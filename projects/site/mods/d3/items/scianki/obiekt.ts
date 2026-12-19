// @project-metadata
// Path: code/elementy-3d/scianki/obiekt.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial } from "three";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/** Ścianka do narysowania: rogi po obwodzie (jednostki osi) i kolor. */
export type SciankaNaScenie = readonly [ rogi: readonly Wektor3[], kolor: string ];

/**
 * Półprzezroczyste tło ścianek: każda wypukła ścianka to wachlarz trójkątów z pierwszego rogu, widoczny z obu stron.
 * Tło nie zapisuje głębi, więc nie zasłania belek, punktów ani innych ścianek leżących za nim.
 */
export function obiektScianek( scianki: readonly SciankaNaScenie[], krycie: number ): Group {
	const grupa = new Group();
	for ( const [ rogi, kolor ] of scianki ) {
		const [ r0 ] = rogi;
		if ( r0 === undefined ) continue;
		const pozycje: number[] = [];
		for ( let i = 1; i + 1 < rogi.length; i++ ) pozycje.push( ...r0, ...( rogi[i] ?? r0 ), ...( rogi[i + 1] ?? r0 ) );
		const geometria = new BufferGeometry();
		geometria.setAttribute( "position", new Float32BufferAttribute( pozycje, 3 ) );
		grupa.add( new Mesh( geometria, new MeshBasicMaterial( { color: kolor, transparent: true, opacity: krycie, side: DoubleSide, depthWrite: false } ) ) );
	}
	return grupa;
}
