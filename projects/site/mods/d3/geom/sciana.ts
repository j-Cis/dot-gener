// @project-metadata
// Path: code/geom3d/sciana.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { iloczynWektorowy, normuj, razy, suma, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/** Środek ściany: średnia jej wierzchołków. */
export function srodekSciany( pkt: readonly Wektor3[] ): Wektor3 {
	return razy( pkt.reduce<Wektor3>( suma, [ 0, 0, 0 ] ), 1 / pkt.length );
}

/**
 * Jednostkowa normalna ściany (metoda Newella). Gdy wierzchołki idą przeciwnie do ruchu wskazówek zegara patrząc
 * z zewnątrz (jak w `wieloscianWypukly`), normalna wskazuje na zewnątrz bryły.
 */
export function normalnaSciany( pkt: readonly Wektor3[] ): Wektor3 {
	let n: Wektor3 = [ 0, 0, 0 ];
	pkt.forEach( ( p, i ) => {
		n = suma( n, iloczynWektorowy( p, pkt[( i + 1 ) % pkt.length] ?? p ) );
	} );
	return normuj( n );
}
