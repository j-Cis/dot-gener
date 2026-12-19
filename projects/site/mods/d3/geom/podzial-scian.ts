// @project-metadata
// Path: code/geom3d/podzial-scian.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { normalnaSciany, srodekSciany } from "@/projects/site/mods/d3/geom/sciana.ts";
import type { Krawedz, Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { razy, suma, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Sposób podziału ścian:
 * - `srodek` — ze środka ściany wysokość wzdłuż normalnej; czubek łączy się belkami z wierzchołkami ściany,
 *   więc n-kąt zamienia się w n trójkątów (piramidę);
 * - `polowy` — połowy krawędzi łączą się kolejno w wielokąt wewnętrzny, w narożnikach zostają trójkąty, a nad
 *   środkiem stoi czubek wysokości połączony z połowami (piramida na wielokącie wewnętrznym).
 */
export type Podzial = "srodek" | "polowy";

export const PODZIALY = [ "srodek", "polowy" ] as const satisfies readonly Podzial[];

/** Czy tekst (np. wartość z listy wyboru) jest sposobem podziału. */
export const czyPodzial = ( t: string ): t is Podzial => PODZIALY.some( ( p ) => p === t );

/**
 * Wynik podziału: wielościan i — dla każdej jego ściany — czy to ścianka gwiazdy, czyli ściana piramidy wyprowadzona
 * z czubka wysokości. Pozostałe ściany (narożne trójkąty przy `polowy`) leżą w płaszczyźnie dawnej ściany.
 */
export type PodzielonaBryla = readonly [ bryla: Wieloscian, gwiazda: readonly boolean[] ];

/**
 * Dzieli każdą ścianę wielościanu. `h` to wysokość czubka nad środkiem ściany: dodatnia na zewnątrz bryły,
 * ujemna do środka (wklęsłość); 0 — czubek leży w płaszczyźnie ściany.
 *
 * Wierzchołki wejściowe zachowują numery 0…V−1, nowe węzły dostają dalsze: najpierw połowy krawędzi (tylko `polowy`,
 * w kolejności krawędzi), potem czubki (w kolejności ścian). Połowa krawędzi jest wspólna dla obu ścian przy tej
 * krawędzi. Ściany wejściowe muszą mieć wierzchołki po kolei, przeciwnie do ruchu wskazówek zegara patrząc z zewnątrz
 * (jak z `wieloscianWypukly`). Połowy i czubki liczymy tak samo jak `wezly`.
 */
export function podzielSciany( w: Wieloscian, podzial: Podzial, h: number ): PodzielonaBryla {
	const wierzcholki: Wektor3[] = [ ...w.wierzcholki ];
	const krawedzie: Krawedz[] = [];
	const sciany: number[][] = [];
	const gwiazda: boolean[] = [];
	const dodajSciane = ( s: number[], zCzubka: boolean ) => {
		sciany.push( s );
		gwiazda.push( zCzubka );
	};
	const punkt = ( i: number ): Wektor3 => {
		const p = wierzcholki[i];
		if ( p === undefined ) throw new Error( `podzielSciany: brak wierzchołka ${i}` );
		return p;
	};
	const dodaj = ( p: Wektor3 ): number => wierzcholki.push( p ) - 1;
	/** i-ty element listy, z zawinięciem. */
	const kolejny = ( s: readonly number[], i: number ): number => s[i % s.length] ?? 0;

	// połowy krawędzi: jeden węzeł na krawędź, krawędź dzieli się na dwie
	const polowy = new Map<string, number>();
	if ( podzial === "polowy" ) {
		for ( const [ a, b ] of w.krawedzie ) {
			const m = dodaj( razy( suma( punkt( a ), punkt( b ) ), 0.5 ) );
			polowy.set( kluczKrawedzi( a, b ), m );
			krawedzie.push( [ a, m ], [ m, b ] );
		}
	} else krawedzie.push( ...w.krawedzie );
	const polowa = ( a: number, b: number ): number => {
		const m = polowy.get( kluczKrawedzi( a, b ) );
		if ( m === undefined ) throw new Error( `podzielSciany: ściana ma bok ${a}–${b}, którego nie ma wśród krawędzi` );
		return m;
	};

	// czubki: w kolejności ścian, zaraz po połowach
	const czubki = w.sciany.map( ( s ) => {
		const pkt = s.map( punkt );
		return dodaj( suma( srodekSciany( pkt ), razy( normalnaSciany( pkt ), h ) ) );
	} );

	w.sciany.forEach( ( s, f ) => {
		const a = czubki[f] ?? 0;
		if ( podzial === "srodek" ) {
			s.forEach( ( v, i ) => {
				krawedzie.push( [ v, a ] );
				dodajSciane( [ a, v, kolejny( s, i + 1 ) ], true );
			} );
			return;
		}
		const m = s.map( ( v, i ) => polowa( v, kolejny( s, i + 1 ) ) );
		m.forEach( ( mi, i ) => {
			const mn = kolejny( m, i + 1 );
			krawedzie.push( [ mi, mn ], [ mi, a ] );
			dodajSciane( [ mi, kolejny( s, i + 1 ), mn ], false ); // narożnik przy wierzchołku między dwiema połowami
			dodajSciane( [ a, mi, mn ], true ); // ścianka piramidy
		} );
	} );
	return [ { wierzcholki, krawedzie, sciany }, gwiazda ];
}

const kluczKrawedzi = ( a: number, b: number ): string => a < b ? `${a},${b}` : `${b},${a}`;
