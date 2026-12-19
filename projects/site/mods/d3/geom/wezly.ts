// @project-metadata
// Path: code/geom3d/wezly.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { normalnaSciany, srodekSciany } from "@/projects/site/mods/d3/geom/sciana.ts";
import type { Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { razy, suma, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Rodzaj węzła, z którego puli wybieramy punkt do blokady:
 * - `wierzcholek` — wierzchołek bryły bazowej;
 * - `polowa` — połowa krawędzi bryły bazowej;
 * - `srodek` — środek ściany bryły bazowej;
 * - `czubek` — czubek wysokości postawionej na środku ściany (wypukłej albo wklęsłej — zależnie od ustawień podziału).
 */
export type RodzajWezla = "wierzcholek" | "polowa" | "srodek" | "czubek";

export const RODZAJE_WEZLOW = [ "wierzcholek", "polowa", "srodek", "czubek" ] as const satisfies readonly RodzajWezla[];

/** Czy tekst (np. wartość z listy wyboru) jest rodzajem węzła. */
export const czyRodzajWezla = ( t: string ): t is RodzajWezla => RODZAJE_WEZLOW.some( ( r ) => r === t );

/**
 * Pula węzłów danego rodzaju, po kolei: wierzchołki w kolejności bryły, połowy w kolejności krawędzi, środki i czubki
 * w kolejności ścian. `h` to wysokość czubka nad środkiem ściany (ujemna — do środka bryły); null — nie ma czubków.
 * Czubki liczymy tak samo jak `podzielSciany`, więc trafiają dokładnie w jej węzły.
 */
export function wezly( w: Wieloscian, rodzaj: RodzajWezla, h: number | null ): Wektor3[] {
	const punkt = ( i: number ): Wektor3 => {
		const p = w.wierzcholki[i];
		if ( p === undefined ) throw new Error( `wezly: brak wierzchołka ${i}` );
		return p;
	};
	switch ( rodzaj ) {
		case "wierzcholek":
			return [ ...w.wierzcholki ];
		case "polowa":
			return w.krawedzie.map( ( [ a, b ] ) => razy( suma( punkt( a ), punkt( b ) ), 0.5 ) );
		case "srodek":
			return w.sciany.map( ( s ) => srodekSciany( s.map( punkt ) ) );
		case "czubek":
			return h === null ? [] : w.sciany.map( ( s ) => {
				const pkt = s.map( punkt );
				return suma( srodekSciany( pkt ), razy( normalnaSciany( pkt ), h ) );
			} );
	}
}
