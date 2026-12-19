// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/ulozenie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { MathUtils, Matrix4, Quaternion, Vector3 } from "three";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Ułożenie bryły o środku w (0, 0, 0): punkt `p0` bryły trafia na koniec „+” osi o kierunku `kierunek` (najkrótszą
 * drogą), a potem bryła jest obrócona wokół tej osi o `katStopnie`.
 *
 * Kąt 0 jest ustalony tak: punkt `odniesienie` (dowolny punkt bryły, który nie leży na prostej przez środek i `p0`)
 * leży w półpłaszczyźnie wyznaczonej przez oś obrotu i oś z — po stronie +z. Gdy oś obrotu to sama oś z, zamiast osi z
 * bierzemy oś x. Dzięki temu ten sam kąt daje zawsze to samo ułożenie, niezależnie od wewnętrznej numeracji.
 */
export function ulozenie( p0: Wektor3, odniesienie: Wektor3, kierunek: Wektor3, katStopnie: number ): Matrix4 {
	const os = new Vector3( ...kierunek ).normalize();
	const doOsi = new Quaternion().setFromUnitVectors( new Vector3( ...p0 ).normalize(), os );
	// rzuty na płaszczyznę prostopadłą do osi
	const naPlaszczyzne = ( v: Vector3 ) => v.addScaledVector( os, -v.dot( os ) ).normalize();
	const a = naPlaszczyzne( new Vector3( ...odniesienie ).applyQuaternion( doOsi ) );
	const b = naPlaszczyzne( Math.abs( os.z ) < 0.999 ? new Vector3( 0, 0, 1 ) : new Vector3( 1, 0, 0 ) );
	const kat = Math.atan2( new Vector3().crossVectors( a, b ).dot( os ), a.dot( b ) );
	const obrot = new Quaternion().setFromAxisAngle( os, kat + MathUtils.degToRad( katStopnie ) ).multiply( doOsi );
	return new Matrix4().makeRotationFromQuaternion( obrot );
}

/** Punkt przekształcony macierzą ułożenia. */
export function przeksztalc( m: Matrix4, p: Wektor3 ): Wektor3 {
	const v = new Vector3( ...p ).applyMatrix4( m );
	return [ v.x, v.y, v.z ];
}
