// @project-metadata
// Path: code/elementy-3d/wspolne/belki.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/** Belka do narysowania: początek i koniec w jednostkach osi oraz kolor. */
export type BelkaNaScenie = readonly [ poczatek: Wektor3, koniec: Wektor3, kolor: string ];

/**
 * Wytłuszczone odcinki jako belki — walce o promieniu `promien` (jednostki osi), tak jak krawędzie brył. Walec three.js
 * stoi wzdłuż osi Y i ma wysokość 1: skala Y to długość odcinka, a obrót prowadzi oś Y na jego kierunek. Belki dzielą
 * geometrię; belki jednego koloru — także materiał (lekko świecący, żeby ciemne kolory nie gasły w cieniu).
 */
export function obiektBelek( belki: readonly BelkaNaScenie[], promien: number ): Group {
	const grupa = new Group();
	const walec = new CylinderGeometry( promien, promien, 1, 12, 1, true );
	const osWalca = new Vector3( 0, 1, 0 );
	const materialy = new Map<string, MeshStandardMaterial>();
	for ( const [ a, b, kolor ] of belki ) {
		let material = materialy.get( kolor );
		if ( material === undefined ) {
			material = new MeshStandardMaterial( { color: kolor, emissive: kolor, emissiveIntensity: 0.35, roughness: 0.45 } );
			materialy.set( kolor, material );
		}
		const pa = new Vector3( ...a ), pb = new Vector3( ...b );
		const wzdluz = pb.clone().sub( pa );
		const m = new Mesh( walec, material );
		m.position.copy( pa ).add( pb ).multiplyScalar( 0.5 );
		m.scale.set( 1, wzdluz.length(), 1 );
		m.quaternion.setFromUnitVectors( osWalca, wzdluz.normalize() );
		grupa.add( m );
	}
	return grupa;
}
