// @project-metadata
// Path: code/geom3d/piramida.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Podzial } from "@/projects/site/mods/d3/geom/podzial-scian.ts";
import { srodekSciany } from "@/projects/site/mods/d3/geom/sciana.ts";
import type { Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { dlugosc, razy, roznica, suma, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Piramida stawiana na ścianie przy podziale (podzial-scian.ts). Jej podstawą jest:
 * - przy `srodek` — sama ściana,
 * - przy `polowy` — wielokąt z połów krawędzi ściany.
 * Podstawa to wielokąt foremny o środku w środku ściany, więc opisują ją dwie liczby: promień (odległość środka ściany
 * od wierzchołka podstawy) i długość boku podstawy. Bok piramidy to belka od czubka do wierzchołka podstawy.
 */
export type PodstawaPiramidy = readonly [ promien: number, bokPodstawy: number ];

/** Podstawa piramidy na pierwszej ścianie — w bryłach foremnych wszystkie ściany są takie same. */
export function podstawaPiramidy( w: Wieloscian, podzial: Podzial ): PodstawaPiramidy {
	const pkt = ( w.sciany[0] ?? [] ).map( ( i ): Wektor3 => w.wierzcholki[i] ?? [ 0, 0, 0 ] );
	const naroza = podzial === "srodek" ? pkt : pkt.map( ( p, i ) => razy( suma( p, pkt[( i + 1 ) % pkt.length] ?? p ), 0.5 ) );
	const c = srodekSciany( pkt );
	const p0 = naroza[0] ?? c, p1 = naroza[1] ?? c;
	return [ dlugosc( roznica( p0, c ) ), dlugosc( roznica( p1, p0 ) ) ];
}

/** Długość boku piramidy przy wysokości `h` (wypukłej albo wklęsłej — liczy się tylko wartość). */
export const bokPiramidy = ( h: number, [ promien ]: PodstawaPiramidy ): number => Math.hypot( h, promien );

/** Wysokość, przy której bok piramidy ma długość `bok`; 0, gdy bok nie jest dłuższy od promienia podstawy. */
export const wysokoscZBoku = ( bok: number, [ promien ]: PodstawaPiramidy ): number => Math.sqrt( Math.max( 0, bok * bok - promien * promien ) );

/**
 * Wysokość piramidy foremnej: bok piramidy równy bokowi podstawy, więc wszystkie krawędzie piramidy są równe,
 * a jej ściany boczne to trójkąty równoboczne. Dla podstaw o 3, 4 i 5 bokach taka wysokość jest dodatnia.
 */
export const wysokoscForemna = ( p: PodstawaPiramidy ): number => wysokoscZBoku( p[1], p );
