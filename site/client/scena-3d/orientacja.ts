// @project-metadata
// Path: site/client/scena-3d/orientacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { MathUtils, Matrix4, Quaternion, Vector3 } from "three";

/**
 * Orientacja świata względem kamery jako kwaternion [x, y, z, w] (jak `worldRotation3D` w Desmos 3D, tylko bez kątów
 * Eulera: kolejne obroty składają się bez osobliwości).
 *
 * Kamera stoi na ujemnej półosi X sceny i patrzy na początek układu; oś Z sceny jest do góry ekranu, a w prawo
 * ekranu biegnie −Y. Stąd osie ekranu, wszystkie przez środek ekranu i p0 (0, 0, 0), niezależne od obrotu sceny:
 * - ⬛oˣ — pozioma, w prawo ekranu;
 * - ⬛oʸ — pionowa, do góry ekranu;
 * - ⬛oᶻ — oś patrzenia, od środka ekranu w głąb, do p0.
 */
export type Kwaternion = readonly [ x: number, y: number, z: number, w: number ];

/** Oś ekranu (⬛oˣ, ⬛oʸ, ⬛oᶻ). */
export type OsEkranu = "oˣ" | "oʸ" | "oᶻ";

const OSIE_EKRANU: { readonly [O in OsEkranu]: readonly [ x: number, y: number, z: number ] } = {
	oˣ: [ 0, -1, 0 ],
	oʸ: [ 0, 0, 1 ],
	oᶻ: [ 1, 0, 0 ],
};

const naKwaternion = ( q: Quaternion ): Kwaternion => [ q.x, q.y, q.z, q.w ];

/**
 * Obraca orientację o kąt w stopniach wokół osi ekranu (prawoskrętnie względem kierunku osi). Obrót wokół osi ekranu
 * działa po wszystkich wcześniejszych, więc mnożymy z lewej strony.
 */
export function obrocWokolOsiEkranu( q: Kwaternion, os: OsEkranu, stopnie: number ): Kwaternion {
	const obrot = new Quaternion().setFromAxisAngle( new Vector3( ...OSIE_EKRANU[os] ), MathUtils.degToRad( stopnie ) );
	return naKwaternion( new Quaternion( ...q ).premultiply( obrot ).normalize() );
}

/**
 * Orientacja, w której kamera widzi świat z kierunku (cos β·cos φ, cos β·sin φ, sin β), gdzie φ = azymut od osi +x
 * w stronę +y, β = wysokość nad płaszczyzną XY (stopnie), a oś z świata jest do góry ekranu (gdy β ≠ ±90°).
 * Złożenie, od prawej: obrót świata wokół jego osi Z, potem pochylenie wokół ⬛oˣ.
 */
export function orientacjaZKierunku( azymut: number, wysokosc: number ): Kwaternion {
	const m = new Matrix4().makeRotationY( -MathUtils.degToRad( wysokosc ) )
		.multiply( new Matrix4().makeRotationZ( Math.PI - MathUtils.degToRad( azymut ) ) );
	return naKwaternion( new Quaternion().setFromRotationMatrix( m ) );
}

/** Macierz obrotu z orientacji. */
export const macierzOrientacji = ( q: Kwaternion ): Matrix4 => new Matrix4().makeRotationFromQuaternion( new Quaternion( ...q ) );
