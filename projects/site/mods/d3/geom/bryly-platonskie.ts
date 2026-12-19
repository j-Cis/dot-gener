// @project-metadata
// Path: code/geom3d/bryly-platonskie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type Wieloscian, wieloscianWypukly } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { normuj, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Bryły platońskie wpisane w sferę o promieniu 1 i środku (0, 0, 0). Podane są tylko wierzchołki (klasyczne
 * współrzędne, potem znormalizowane do długości 1) — ściany i krawędzie wylicza `wieloscianWypukly`.
 */

/** Złoty podział φ = (1 + √5) / 2 — w wierzchołkach dwunastościanu i dwudziestościanu. */
const FI = ( 1 + Math.sqrt( 5 ) ) / 2;

export interface BrylaPlatonska {
	readonly nazwa: string;
	/** Nazwa angielska. */
	readonly nazwaAng: string;
	readonly bryla: Wieloscian;
}

/** Wszystkie warianty znaków ± niezerowych współrzędnych punktu, np. (1, 0, 1) → 4 punkty. */
function zeZnakami( [ x, y, z ]: Wektor3 ): Wektor3[] {
	const warianty = ( v: number ): number[] => v === 0 ? [ 0 ] : [ v, -v ];
	return warianty( x ).flatMap( ( a ) => warianty( y ).flatMap( ( b ) => warianty( z ).map( ( c ): Wektor3 => [ a, b, c ] ) ) );
}

const platonska = ( nazwa: string, nazwaAng: string, wierzcholki: readonly Wektor3[] ): BrylaPlatonska => ( {
	nazwa,
	nazwaAng,
	bryla: wieloscianWypukly( wierzcholki.map( normuj ) ),
} );

export const BRYLY_PLATONSKIE = {
	czworoscian: platonska( "Czworościan foremny", "Tetrahedron", [ [ 1, 1, 1 ], [ 1, -1, -1 ], [ -1, 1, -1 ], [ -1, -1, 1 ] ] ),
	szescian: platonska( "Sześcian foremny", "Hexahedron", zeZnakami( [ 1, 1, 1 ] ) ),
	osmioscian: platonska( "Ośmiościan foremny", "Octahedron", [ ...zeZnakami( [ 1, 0, 0 ] ), ...zeZnakami( [ 0, 1, 0 ] ), ...zeZnakami( [ 0, 0, 1 ] ) ] ),
	dwunastoscian: platonska( "Dwunastościan foremny", "Dodecahedron", [
		...zeZnakami( [ 1, 1, 1 ] ),
		...zeZnakami( [ 0, 1 / FI, FI ] ),
		...zeZnakami( [ 1 / FI, FI, 0 ] ),
		...zeZnakami( [ FI, 0, 1 / FI ] ),
	] ),
	dwudziestoscian: platonska( "Dwudziestościan foremny", "Icosahedron", [ ...zeZnakami( [ 0, 1, FI ] ), ...zeZnakami( [ 1, FI, 0 ] ), ...zeZnakami( [ FI, 0, 1 ] ) ] ),
} as const satisfies Readonly<Record<string, BrylaPlatonska>>;

export type KluczBrylyPlatonskiej = keyof typeof BRYLY_PLATONSKIE;

/**
 * Opis w zapisie S: {SV, SB, F: n×{FV, FB}} — SV wierzchołki bryły, SB krawędzie (belki), F ściany,
 * FV i FB wierzchołki i krawędzie jednej ściany. Liczby wynikają z geometrii, np. dla czworościanu SB = 6.
 */
export function opisS( w: Wieloscian ): string {
	const ile = new Map<number, number>();
	for ( const s of w.sciany ) ile.set( s.length, ( ile.get( s.length ) ?? 0 ) + 1 );
	const f = [ ...ile ].map( ( [ boki, liczba ] ) => `${liczba}×{FV:${boki}, FB:${boki}}` ).join( " + " );
	return `S: {SV:${w.wierzcholki.length}, SB:${w.krawedzie.length}, F:${f}}`;
}
