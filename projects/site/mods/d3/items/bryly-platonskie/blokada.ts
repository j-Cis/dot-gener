// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/blokada.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { katyNaPlaszczyzne, katyNaProsta, obrocWokolOsi } from "@/projects/site/mods/d3/geom/obrot-wokol-osi.ts";
import { type Blokada, type NazwaOsi, OSIE, rozbierzBlokade } from "@/projects/site/mods/d3/geom/osie.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Ułożenie spełniające 2. blokadę: kąt obrotu wokół osi 1. blokady (w stopniach, od −180 do 180, liczony od ułożenia
 * z kątem 0 — tak jak suwak) i numer kandydata, który trafił na oś albo w płaszczyznę.
 */
export type Wariant = readonly [ katStopnie: number, kandydat: number ];

/**
 * Wynik 2. blokady:
 * - `niemozliwa` — żaden kandydat nie trafi na wybraną oś ani w płaszczyznę;
 * - `zawsze` — kandydat leży w płaszczyźnie przy każdym obrocie (płaszczyzna prostopadła do osi 1. blokady),
 *   więc blokada nie ustala obrotu — dalej ustala go suwak;
 * - `warianty` — lista różnych ułożeń, po kolei według kąta.
 */
export type WynikBlokady =
	| readonly [ "niemozliwa" ]
	| readonly [ "zawsze", kandydat: number ]
	| readonly [ "warianty", warianty: readonly Wariant[] ];

/**
 * Szuka obrotów wokół osi `os1`, po których któryś z `kandydaci` leży na osi (na którymkolwiek jej końcu) albo
 * w płaszczyźnie z `blokada`. Punkty są w układzie po ułożeniu z kątem 0, więc węzeł 1. blokady leży już na osi `os1`.
 * Kandydaci nie mogą leżeć na prostej osi 1. blokady — takie trzeba odrzucić wcześniej.
 *
 * Dwa obroty dające to samo położenie wszystkich `bazowe` (wierzchołków bryły bazowej) to jedno ułożenie — zostaje
 * ten z kątem najbliższym 0. Tak znikają powtórzenia wynikające z symetrii bryły.
 */
export function wynikBlokady( bazowe: readonly Wektor3[], kandydaci: readonly Wektor3[], os1: NazwaOsi, blokada: Blokada ): WynikBlokady {
	if ( blokada === os1 ) return [ "niemozliwa" ];
	const a = OSIE[os1];
	const [ rodzaj, os ] = rozbierzBlokade( blokada );
	const ulozenia = new Map<string, Wariant>();
	for ( const [ i, p ] of kandydaci.entries() ) {
		const katy = rodzaj === "os" ? katyNaProsta( p, a, OSIE[os] ) : katyNaPlaszczyzne( p, a, OSIE[os] );
		if ( katy === "zawsze" ) return [ "zawsze", i ];
		for ( const kat of katy ) {
			const stopnie = naPolOkregu( naStopnie( kat ) );
			const klucz = kluczUlozenia( bazowe, a, kat );
			const byl = ulozenia.get( klucz );
			if ( byl === undefined || Math.abs( stopnie ) < Math.abs( byl[0] ) - 1e-9 ) ulozenia.set( klucz, [ stopnie, i ] );
		}
	}
	if ( ulozenia.size === 0 ) return [ "niemozliwa" ];
	return [ "warianty", [ ...ulozenia.values() ].sort( ( x, y ) => x[0] - y[0] ) ];
}

/** Radiany na stopnie. */
const naStopnie = ( kat: number ): number => kat * 180 / Math.PI;

/** Kąt w stopniach sprowadzony do przedziału od −180 do 180. */
const naPolOkregu = ( stopnie: number ): number => ( ( stopnie % 360 ) + 540 ) % 360 - 180;

/** Odcisk ułożenia: położenia wierzchołków po obrocie, zaokrąglone i posortowane (kolejność wierzchołków nie gra roli). */
function kluczUlozenia( bazowe: readonly Wektor3[], a: Wektor3, kat: number ): string {
	return bazowe.map( ( p ) => obrocWokolOsi( p, a, kat ).map( ( x ) => Math.round( x * 1e5 ) + 0 ).join( "," ) ).sort().join( ";" );
}
