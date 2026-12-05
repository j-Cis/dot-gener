// @project-metadata
// Path: site/client/scena-3d/orientacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { MathUtils, Matrix4 } from "three";

/**
 * Macierz orientacji świata względem kamery (jak `worldRotation3D` w Desmos 3D) z kątów nawigacji w stopniach.
 *
 * Kamera stoi na ujemnej półosi X sceny i patrzy na początek układu; oś Z sceny jest do góry ekranu, oś Y — pozioma.
 * Złożenie, od prawej: obrót świata wokół jego osi Z, pochylenie wokół poziomej osi ekranu, obrót wokół osi patrzenia.
 * Kamera widzi wtedy świat z kierunku (cos β·cos φ, cos β·sin φ, sin β), gdzie φ = `obrot`, β = `odchylenie`.
 */
export function orientacja( obrot: number, odchylenie: number, rotacja: number ): Matrix4 {
	const rad = MathUtils.degToRad;
	return new Matrix4().makeRotationX( -rad( rotacja ) )
		.multiply( new Matrix4().makeRotationY( -rad( odchylenie ) ) )
		.multiply( new Matrix4().makeRotationZ( Math.PI - rad( obrot ) ) );
}
