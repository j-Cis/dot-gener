// @project-metadata
// Path: code/geom3d/wieloscian-wypukly.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { dlugosc, iloczynSkalarny, iloczynWektorowy, normuj, roznica, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/** Para indeksów wierzchołków. */
export type Krawedz = readonly [ a: number, b: number ];

/** Wielościan: wierzchołki, krawędzie i ściany (indeksy wierzchołków po kolei wokół ściany). */
export interface Wieloscian {
	readonly wierzcholki: readonly Wektor3[];
	readonly krawedzie: readonly Krawedz[];
	readonly sciany: readonly (readonly number[])[];
}

/** Tolerancja dla współrzędnych rzędu 1. */
const EPS = 1e-7;

/**
 * Wielościan wypukły z samych wierzchołków — wszystkie muszą leżeć na jego brzegu, jak w bryłach foremnych.
 *
 * Ścianą jest płaszczyzna przez co najmniej trzy wierzchołki, po której jednej stronie leżą wszystkie pozostałe.
 * Wierzchołki ściany porządkujemy kątem wokół jej środka, przeciwnie do ruchu wskazówek zegara patrząc z zewnątrz.
 * Krawędzie to boki ścian. Dzięki temu bryła wymaga podania tylko wierzchołków, a ściany i krawędzie wynikają z geometrii.
 */
export function wieloscianWypukly( wierzcholki: readonly Wektor3[] ): Wieloscian {
	const punkt = ( i: number ): Wektor3 => {
		const p = wierzcholki[i];
		if ( p === undefined ) throw new Error( `wieloscianWypukly: brak wierzchołka ${i}` );
		return p;
	};
	const n = wierzcholki.length;
	const sciany: number[][] = [];
	const znane = new Set<string>();

	for ( let i = 0; i < n; i++ ) {
		for ( let j = i + 1; j < n; j++ ) {
			for ( let k = j + 1; k < n; k++ ) {
				const a = punkt( i );
				const normalna = iloczynWektorowy( roznica( punkt( j ), a ), roznica( punkt( k ), a ) );
				if ( dlugosc( normalna ) < EPS ) continue; // trzy punkty na jednej prostej
				let nor = normuj( normalna );
				const d = iloczynSkalarny( nor, a );
				const odleglosci = wierzcholki.map( ( p ) => iloczynSkalarny( nor, p ) - d );
				const przed = odleglosci.some( ( s ) => s > EPS ), za = odleglosci.some( ( s ) => s < -EPS );
				if ( przed && za ) continue; // płaszczyzna przecina bryłę
				const sciana = odleglosci.flatMap( ( s, m ) => Math.abs( s ) <= EPS ? [ m ] : [] );
				const klucz = sciana.join( "," );
				if ( znane.has( klucz ) ) continue;
				znane.add( klucz );
				if ( przed ) nor = [ -nor[0], -nor[1], -nor[2] ]; // normalna na zewnątrz
				sciany.push( wokolSrodka( sciana, nor, punkt ) );
			}
		}
	}

	const krawedzie: Krawedz[] = [];
	const znaneKrawedzie = new Set<string>();
	for ( const s of sciany ) {
		s.forEach( ( a, m ) => {
			const b = s[( m + 1 ) % s.length] ?? a;
			const para: Krawedz = a < b ? [ a, b ] : [ b, a ];
			if ( znaneKrawedzie.has( `${para[0]},${para[1]}` ) ) return;
			znaneKrawedzie.add( `${para[0]},${para[1]}` );
			krawedzie.push( para );
		} );
	}
	return { wierzcholki, krawedzie, sciany };
}

/** Indeksy wierzchołków ściany posortowane kątem wokół jej środka (przeciwnie do wskazówek zegara względem `nor`). */
function wokolSrodka( sciana: readonly number[], nor: Wektor3, punkt: ( i: number ) => Wektor3 ): number[] {
	const pkt = sciana.map( punkt );
	const suma = pkt.reduce<Wektor3>( ( s, p ) => [ s[0] + p[0], s[1] + p[1], s[2] + p[2] ], [ 0, 0, 0 ] );
	const srodek: Wektor3 = [ suma[0] / pkt.length, suma[1] / pkt.length, suma[2] / pkt.length ];
	const u = normuj( roznica( pkt[0] ?? srodek, srodek ) );
	const v = iloczynWektorowy( nor, u );
	const kat = ( i: number ): number => {
		const r = roznica( punkt( i ), srodek );
		return Math.atan2( iloczynSkalarny( r, v ), iloczynSkalarny( r, u ) );
	};
	return [ ...sciana ].sort( ( a, b ) => kat( a ) - kat( b ) );
}
