// @project-metadata
// Path: site/client/scena-3d/zwolnij.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { Line, Mesh, type Object3D, Points } from "three";

/**
 * Zwalnia geometrie i materiały obiektu oraz jego potomków (pamięć karty graficznej). three.js nie robi tego sam
 * przy usuwaniu obiektu ze sceny. Wspólną geometrię lub materiał można zwolnić wielokrotnie — to bezpieczne.
 */
export function zwolnij( obiekt: Object3D ): void {
	obiekt.traverse( ( o ) => {
		if ( !( o instanceof Mesh || o instanceof Line || o instanceof Points ) ) return;
		o.geometry.dispose();
		for ( const m of Array.isArray( o.material ) ? o.material : [ o.material ] ) m.dispose();
	} );
}
