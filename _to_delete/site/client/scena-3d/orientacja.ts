// @project-metadata
// Path: site/client/scena-3d/orientacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { Euler, Matrix4, Quaternion, Vector3 } from "three";

/**
 * Orientacja świata względem kamery — macierz obrotu, jak `worldRotation3D` w Desmos 3D.
 *
 * Układ kamery: kamera stoi na ujemnej półosi X i patrzy na początek układu, oś Z jest „do góry” ekranu.
 * Poziomą osią ekranu jest więc oś Y kamery, a obrót wokół niej to pochylenie sceny.
 */

/** Obrót wokół osi Z o kąt `a` (rad) — w Desmos `jp(a)`. Mnożony z prawej kręci światem wokół jego własnej osi Z. */
export const obrotZ = ( a: number ): Matrix4 => new Matrix4().makeRotationZ( a );

/** Pochylenie o kąt `a` (rad) wokół poziomej osi ekranu — w Desmos `cd(a)`, czyli obrót wokół Y o −a. */
export const pochylenie = ( a: number ): Matrix4 => new Matrix4().makeRotationY( -a );

/** Orientacja domyślna Desmos 3D: obrót o −11π/16 wokół Z, potem pochylenie o π/8. */
export const orientacjaDomyslna = (): Matrix4 => pochylenie( Math.PI / 8 ).multiply( obrotZ( -11 * Math.PI / 16 ) );

/** Widok z góry na płaszczyznę XY: oś x w prawo ekranu, oś y do góry ekranu. */
export const orientacjaXY = (): Matrix4 => pochylenie( Math.PI / 2 ).multiply( obrotZ( -Math.PI / 2 ) );

/**
 * Sprzężenie Rᵀ·M·R. Obrót M podany w układzie kamery staje się obrotem w układzie świata, więc R·(Rᵀ·M·R) = M·R:
 * mnożenie z prawej działa jak mnożenie z lewej. Tak Desmos dokłada pochylenie do obrotu świata.
 */
export const wUkladzieSwiata = ( r: Matrix4, m: Matrix4 ): Matrix4 => r.clone().transpose().multiply( m ).multiply( r );

const CWIERC = Math.PI / 2;
const doCwierci = ( a: number ): number => CWIERC * Math.floor( a / CWIERC + 0.5 );

/**
 * Przyciąganie jak w Desmos 3D: kąty Eulera (kolejność YXZ) bliskie wielokrotności π/2 — o mniej niż `prog` radianów —
 * są wyrównywane. Dzięki temu łatwo trafić w widok wzdłuż osi albo dokładnie z boku.
 */
export function przyciagnij( r: Matrix4, prog = 0.03 ): Matrix4 {
	const e = new Euler().setFromRotationMatrix( r, "YXZ" );
	const y = doCwierci( e.y ), z = doCwierci( e.z );
	const naY = Math.abs( e.y - y ) < prog, naZ = Math.abs( e.z - z ) < prog;
	if ( !naY && !naZ ) return r.clone();
	return new Matrix4().makeRotationFromEuler( new Euler( 0, naY ? y : e.y, naZ ? z : e.z, "YXZ" ) );
}

/** Oś i kąt obrotu (kąt w przedziale [0, π], znak niesie oś). */
export function osIKat( m: Matrix4 ): readonly [ os: Vector3, kat: number ] {
	const q = new Quaternion().setFromRotationMatrix( m );
	if ( q.w < 0 ) q.set( -q.x, -q.y, -q.z, -q.w );
	const s = Math.sqrt( Math.max( 0, 1 - q.w * q.w ) );
	if ( s < 1e-9 ) return [ new Vector3( 0, 0, 1 ), 0 ];
	return [ new Vector3( q.x / s, q.y / s, q.z / s ), 2 * Math.acos( Math.min( 1, q.w ) ) ];
}
