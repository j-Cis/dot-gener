// @project-metadata
// Path: code/elementy-3d/punkty/obiekt.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { BackSide, Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry } from "three";
import { KOLOR_OBRYSU, SKALA_OBRYSU } from "@/projects/site/mods/d3/items/punkty/dane.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/** Punkt do narysowania: położenie w jednostkach osi i kolor. */
export type PunktNaScenie = readonly [ polozenie: Wektor3, kolor: string ];

/**
 * Obiekt three.js z punktami: każdy to pełna kula w swoim kolorze (lekko świecąca, żeby ciemne kolory nie gasły
 * w cieniu) z jasnym obrysem — tylną stroną większej kuli. Obrys sprawia, że widać też punkty ciemne na ciemnym tle,
 * np. czarny p0. Kule i obrysy dzielą jedną geometrię; każda kula ma własny materiał.
 */
export function obiektPunktow( punkty: readonly PunktNaScenie[], promien: number ): Group {
	const grupa = new Group();
	const kula = new SphereGeometry( promien, 32, 20 );
	const obrys = new MeshBasicMaterial( { color: KOLOR_OBRYSU, side: BackSide } );
	for ( const [ [ x, y, z ], kolor ] of punkty ) {
		const c = new Color( kolor );
		const punkt = new Mesh( kula, new MeshStandardMaterial( { color: c, emissive: c.clone().multiplyScalar( 0.35 ), roughness: 0.45 } ) );
		punkt.position.set( x, y, z );
		const otoczka = new Mesh( kula, obrys );
		otoczka.scale.setScalar( SKALA_OBRYSU );
		punkt.add( otoczka );
		grupa.add( punkt );
	}
	return grupa;
}
