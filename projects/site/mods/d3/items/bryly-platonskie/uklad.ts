// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/uklad.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Matrix4 } from "three";
import { BRYLY_PLATONSKIE, type KluczBrylyPlatonskiej } from "@/projects/site/mods/d3/geom/bryly-platonskie.ts";
import { type Blokada, type NazwaOsi, OSIE } from "@/projects/site/mods/d3/geom/osie.ts";
import { podzielSciany } from "@/projects/site/mods/d3/geom/podzial-scian.ts";
import type { Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { dlugosc, iloczynWektorowy, roznica, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";
import { type RodzajWezla, wezly } from "@/projects/site/mods/d3/geom/wezly.ts";
import { type WynikBlokady, wynikBlokady } from "@/projects/site/mods/d3/items/bryly-platonskie/blokada.ts";
import type { StanBryly } from "@/projects/site/mods/d3/items/bryly-platonskie/stan.ts";
import { przeksztalc, ulozenie } from "@/projects/site/mods/d3/items/bryly-platonskie/ulozenie.ts";

/**
 * Z ustawień bryły (stan.ts) liczy wszystko, czego potrzebują scena i panel: geometrię po podziale, ułożenie,
 * węzły zakotwiczone i dostępność blokad. Bryły platońskie są wierzchołkowo-, krawędziowo- i ścianowo-przechodnie,
 * więc w 1. blokadzie wystarczy wziąć pierwszy węzeł danego rodzaju — każdy inny daje to samo po obrocie.
 */

/** Tolerancja dla współrzędnych rzędu 1. */
const EPS = 1e-7;

/** Dane wspólne dla obu blokad, liczone raz dla bryły i jej ustawień. */
export interface Kontekst {
	/** Bryła bazowa (przed podziałem ścian). */
	readonly bryla: Wieloscian;
	/** Długość krawędzi bryły bazowej. */
	readonly krawedz: number;
	/** Wysokość czubków nad środkami ścian (ujemna — wklęsła) albo null, gdy ściany nie są dzielone. */
	readonly h: number | null;
	readonly os1: NazwaOsi;
	/** Węzeł 1. blokady w układzie bryły. */
	readonly p0: Wektor3;
	/** Czy wybrany rodzaj węzła 1. blokady dało się użyć; jeśli nie — `p0` to wierzchołek nr 0. */
	readonly pierwszyMozliwy: boolean;
	/** Punkt ustalający kąt 0 obrotu wokół osi (ulozenie.ts). */
	readonly odniesienie: Wektor3;
	/** Wierzchołki bryły bazowej po ułożeniu z kątem 0. */
	readonly bazoweZero: readonly Wektor3[];
	/** Macierz ułożenia z kątem 0. */
	readonly zero: Matrix4;
}

const krawedzBryly = ( b: Wieloscian ): number => {
	const [ a, c ] = b.krawedzie[0] ?? [ 0, 0 ];
	return dlugosc( roznica( b.wierzcholki[a] ?? [ 0, 0, 0 ], b.wierzcholki[c] ?? [ 0, 0, 0 ] ) );
};

/** Wysokość czubków w jednostkach osi albo null, gdy ściany nie są dzielone. */
export function wysokosc( s: StanBryly, krawedz: number ): number | null {
	if ( s.podzial === null ) return null;
	return s.wklesla ? -s.wysokosci[1] * krawedz : s.wysokosci[0] * krawedz;
}

/** Czy punkty leżą na jednej prostej przez środek (albo któryś jest w środku). */
const naJednejProstej = ( p: Wektor3, q: Wektor3 ): boolean => dlugosc( iloczynWektorowy( p, q ) ) < EPS * Math.max( 1, dlugosc( p ) * dlugosc( q ) );

/** Pierwszy węzeł danego rodzaju albo null, gdy nie ma żadnego albo leży w środku bryły (nie wyznacza kierunku). */
function wezelPierwszy( bryla: Wieloscian, rodzaj: RodzajWezla, h: number | null ): Wektor3 | null {
	const p = wezly( bryla, rodzaj, h )[0];
	return p === undefined || dlugosc( p ) < EPS ? null : p;
}

/** Czy węzeł tego rodzaju może być węzłem 1. blokady przy obecnych ustawieniach bryły. */
export function pierwszyMozliwy( k: KluczBrylyPlatonskiej, s: StanBryly, rodzaj: RodzajWezla ): boolean {
	const bryla = BRYLY_PLATONSKIE[k].bryla;
	return wezelPierwszy( bryla, rodzaj, wysokosc( s, krawedzBryly( bryla ) ) ) !== null;
}

export function kontekst( k: KluczBrylyPlatonskiej, s: StanBryly ): Kontekst {
	const bryla = BRYLY_PLATONSKIE[k].bryla;
	const krawedz = krawedzBryly( bryla );
	const h = wysokosc( s, krawedz );
	const [ rodzaj1, os1 ] = s.pierwszy;
	const wybrany = wezelPierwszy( bryla, rodzaj1, h );
	const p0 = wybrany ?? bryla.wierzcholki[0] ?? [ 0, 0, 1 ];
	const odniesienie = bryla.wierzcholki.find( ( v ) => !naJednejProstej( v, p0 ) ) ?? [ 1, 0, 0 ];
	const zero = ulozenie( p0, odniesienie, OSIE[os1], 0 );
	return {
		bryla,
		krawedz,
		h,
		os1,
		p0,
		pierwszyMozliwy: wybrany !== null,
		odniesienie,
		bazoweZero: bryla.wierzcholki.map( ( p ) => przeksztalc( zero, p ) ),
		zero,
	};
}

/** Kandydaci do 2. blokady w układzie bryły: węzły danego rodzaju, które nie leżą na prostej osi 1. blokady. */
export function kandydaci( kx: Kontekst, rodzaj: RodzajWezla ): Wektor3[] {
	return wezly( kx.bryla, rodzaj, kx.h ).filter( ( p ) => !naJednejProstej( p, kx.p0 ) );
}

/** Wynik 2. blokady dla węzłów danego rodzaju na osi albo płaszczyźnie `blokada`. */
export function blokada2( kx: Kontekst, rodzaj: RodzajWezla, blokada: Blokada ): WynikBlokady {
	return wynikBlokady( kx.bazoweZero, kandydaci( kx, rodzaj ).map( ( p ) => przeksztalc( kx.zero, p ) ), kx.os1, blokada );
}

/** Geometria do narysowania: bryła bazowa albo po podziale ścian. */
export type Geometria = readonly [ bryla: Wieloscian, klucz: string, gwiazda: readonly boolean[] ];

/**
 * Geometria do narysowania: bryła bazowa albo po podziale ścian, klucz, który zmienia się razem z nią, i dla każdej
 * ściany — czy to ścianka gwiazdy (z czubka wysokości).
 */
export function geometria( kx: Kontekst, s: StanBryly ): Geometria {
	if ( s.podzial === null || kx.h === null ) return [ kx.bryla, "bazowa", kx.bryla.sciany.map( () => false ) ];
	const [ bryla, gwiazda ] = podzielSciany( kx.bryla, s.podzial, kx.h );
	return [ bryla, `${s.podzial}:${kx.h}`, gwiazda ];
}

/** Ułożenie bryły na scenie. */
export interface Uklad {
	readonly macierz: Matrix4;
	/** Węzły zakotwiczone w układzie bryły: 1. blokady i (gdy jest) 2. blokady. */
	readonly kotwice: readonly [ pierwsza: Wektor3, druga: Wektor3 | null ];
	/** Wynik 2. blokady albo null, gdy jej nie wybrano. */
	readonly wynik2: WynikBlokady | null;
	/** Numer użytego ułożenia z listy wariantów (już w zakresie listy). */
	readonly wariant: number;
	/** Czy obrót ustala suwak (2. blokada nie ustala go albo jej nie ma). */
	readonly suwak: boolean;
}

export function uklad( kx: Kontekst, s: StanBryly ): Uklad {
	const [ rodzaj2, blokada ] = s.drugi;
	const wynik2 = blokada === null ? null : blokada2( kx, rodzaj2, blokada );
	const kand = kandydaci( kx, rodzaj2 );
	let kat = s.obrot, druga: Wektor3 | null = null, wariant = 0, suwak = true;
	if ( wynik2 !== null && wynik2[0] === "warianty" ) {
		wariant = s.wariant % wynik2[1].length;
		const [ katWariantu, i ] = wynik2[1][wariant] ?? [ 0, -1 ];
		kat = katWariantu;
		druga = kand[i] ?? null;
		suwak = false;
	} else if ( wynik2 !== null && wynik2[0] === "zawsze" ) druga = kand[wynik2[1]] ?? null;
	return { macierz: ulozenie( kx.p0, kx.odniesienie, OSIE[kx.os1], kat ), kotwice: [ kx.p0, druga ], wynik2, wariant, suwak };
}
