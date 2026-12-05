// @project-metadata
// Path: site/client/scena-3d/kamera.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { MathUtils, OrthographicCamera, PerspectiveCamera } from "three";

/**
 * Kamera jak w Desmos 3D: stoi na ujemnej półosi X, patrzy na początek układu, oś Z jest „do góry”.
 *
 * Kadr różni się od Desmos: tam pół krótszego boku ekranu to 2,95 jednostki sceny, tu 3,6. Pudło ma bok 4, więc
 * opisana na nim kula ma promień 2√3 ≈ 3,46 — przy 3,6 całe pudło mieści się w kadrze w każdej orientacji
 * (w Desmos wierzchołki wychodzą poza kadr, np. w widoku izometrycznym).
 */
export type Kamera = OrthographicCamera | PerspectiveCamera;

/** Pół krótszego boku widoku w jednostkach sceny (przy powiększeniu ×1). */
const POL_WIDOKU = 3.6;
/** Odległość kamery przy perspektywie 1 (i w rzucie równoległym). */
const ODLEGLOSC = 50;

/**
 * Ustawia kamerę dla danej perspektywy, proporcji ekranu (szerokość / wysokość) i powiększenia. Zwraca `stara`, gdy
 * rodzaj kamery się nie zmienia; inaczej nową kamerę.
 *
 * Perspektywa p > 0: kamera w odległości 50 / p, a kąt widzenia taki, że w środku sceny widać zawsze tyle samo —
 * zmienia się tylko zniekształcenie. Perspektywa 0: rzut równoległy o tym samym kadrze.
 */
export function ustawKamere( stara: Kamera | null, perspektywa: number, proporcja: number, powiekszenie: number ): Kamera {
	const kamera: Kamera = perspektywa <= 0
		? ( stara instanceof OrthographicCamera ? stara : new OrthographicCamera() )
		: ( stara instanceof PerspectiveCamera ? stara : new PerspectiveCamera() );
	/** Pół wysokości kadru: na ekranie wyższym niż szerokim krótszym bokiem jest szerokość. */
	const wysokosc = POL_WIDOKU / Math.min( proporcja, 1 );

	if ( kamera instanceof PerspectiveCamera ) {
		const odleglosc = ODLEGLOSC / perspektywa;
		kamera.fov = MathUtils.radToDeg( 2 * Math.atan( wysokosc / odleglosc ) );
		kamera.aspect = proporcja;
		kamera.near = Math.max( 0.01, odleglosc - 5 );
		kamera.far = odleglosc + 5;
		kamera.position.set( -odleglosc, 0, 0 );
	} else {
		kamera.left = -wysokosc * proporcja;
		kamera.right = wysokosc * proporcja;
		kamera.top = wysokosc;
		kamera.bottom = -wysokosc;
		kamera.near = ODLEGLOSC - 5;
		kamera.far = ODLEGLOSC + 5;
		kamera.position.set( -ODLEGLOSC, 0, 0 );
	}
	kamera.zoom = powiekszenie;
	kamera.up.set( 0, 0, 1 );
	kamera.lookAt( 0, 0, 0 );
	kamera.updateProjectionMatrix();
	return kamera;
}
