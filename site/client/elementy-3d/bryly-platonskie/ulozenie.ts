// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/ulozenie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { MathUtils, Matrix4, Quaternion, Vector3 } from "three";
import type { Wieloscian } from "@/site/common/geom3d/wieloscian-wypukly.ts";
import type { Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Ułożenie bryły o środku w (0, 0, 0): wierzchołek nr 0 trafia na prostą o kierunku `kierunek`, a bryła jest obrócona
 * wokół tej prostej o `katStopnie`.
 *
 * Kąt 0 jest ustalony tak: sąsiad wierzchołka nr 0 (drugi koniec jego pierwszej krawędzi) leży w płaszczyźnie
 * wyznaczonej przez oś obrotu i oś z — po stronie +z. Gdy oś obrotu to sama oś z, zamiast osi z bierzemy oś x.
 * Dzięki temu ten sam kąt daje zawsze to samo ułożenie, niezależnie od wewnętrznej numeracji wierzchołków.
 */
export function ulozenie( bryla: Wieloscian, kierunek: Wektor3, katStopnie: number ): Matrix4 {
	const [ w0, w1 ] = wierzcholekISasiad( bryla );
	const os = new Vector3( ...kierunek ).normalize();
	const odniesienie = Math.abs( os.z ) < 0.999 ? new Vector3( 0, 0, 1 ) : new Vector3( 1, 0, 0 );
	return wokolOsi( os, w0, new Vector3( ...w1 ), odniesienie, MathUtils.degToRad( katStopnie ) );
}

/**
 * Ułożenie dwoma wierzchołkami: wierzchołek nr 0 na prostej `kierunek`, a drugi wierzchołek — jak najbliżej kierunku
 * `drugi`. Zwraca macierz, numer drugiego wierzchołka i jego odchyłkę od kierunku `drugi` w stopniach.
 *
 * Kąt między dwoma wierzchołkami (widziany ze środka) wynika z bryły, więc drugi wierzchołek trafia dokładnie
 * na kierunek `drugi` tylko wtedy, gdy kąt między kierunkami jest jednym z tych kątów. Dlatego drugim wierzchołkiem
 * jest ten, którego kąt od wierzchołka nr 0 najmniej różni się od kąta między kierunkami (bez wierzchołka
 * przeciwległego — leży na osi i nie ustala obrotu). Obrót wokół osi kładzie go w półpłaszczyźnie (oś, `drugi`);
 * odchyłka to wtedy różnica tych dwóch kątów — 0 oznacza trafienie dokładne.
 */
export function ulozenieDwomaWierzcholkami(
	bryla: Wieloscian,
	kierunek: Wektor3,
	drugi: Wektor3,
): readonly [ macierz: Matrix4, wierzcholek: number, odchylkaStopnie: number ] {
	const os = new Vector3( ...kierunek ).normalize();
	const cel = new Vector3( ...drugi ).normalize();
	const katKierunkow = os.angleTo( cel );
	const w0 = new Vector3( ...wierzcholek( bryla, 0 ) ).normalize();

	let najlepszy = -1, odchylka = Infinity;
	bryla.wierzcholki.forEach( ( p, i ) => {
		const kat = w0.angleTo( new Vector3( ...p ).normalize() );
		if ( i === 0 || kat > Math.PI - 1e-6 ) return;
		const roznica = Math.abs( kat - katKierunkow );
		if ( roznica < odchylka - 1e-9 ) {
			najlepszy = i;
			odchylka = roznica;
		}
	} );
	if ( najlepszy < 0 || katKierunkow < 1e-6 || katKierunkow > Math.PI - 1e-6 ) return [ ulozenie( bryla, kierunek, 0 ), -1, NaN ];
	const macierz = wokolOsi( os, wierzcholek( bryla, 0 ), new Vector3( ...wierzcholek( bryla, najlepszy ) ), cel, 0 );
	return [ macierz, najlepszy, MathUtils.radToDeg( odchylka ) ];
}

/**
 * Obrót złożony z dwóch: wierzchołek `w0` na oś `os` (najkrótszą drogą), potem obrót wokół osi tak, by punkt `p`
 * leżał w półpłaszczyźnie wyznaczonej przez oś i kierunek `cel`, i dalej o `dodatkowyKat` (rad).
 */
function wokolOsi( os: Vector3, w0: Wektor3, p: Vector3, cel: Vector3, dodatkowyKat: number ): Matrix4 {
	const doOsi = new Quaternion().setFromUnitVectors( new Vector3( ...w0 ).normalize(), os );
	// rzuty na płaszczyznę prostopadłą do osi
	const naPlaszczyzne = ( v: Vector3 ) => v.addScaledVector( os, -v.dot( os ) ).normalize();
	const a = naPlaszczyzne( p.clone().applyQuaternion( doOsi ) );
	const b = naPlaszczyzne( cel.clone() );
	const kat = Math.atan2( new Vector3().crossVectors( a, b ).dot( os ), a.dot( b ) );
	return new Matrix4().makeRotationFromQuaternion( new Quaternion().setFromAxisAngle( os, kat + dodatkowyKat ).multiply( doOsi ) );
}

function wierzcholek( bryla: Wieloscian, i: number ): Wektor3 {
	const p = bryla.wierzcholki[i];
	if ( p === undefined ) throw new Error( `ulozenie: bryła nie ma wierzchołka ${i}` );
	return p;
}

/** Wierzchołek nr 0 i drugi koniec jego pierwszej krawędzi. */
function wierzcholekISasiad( bryla: Wieloscian ): readonly [ Wektor3, Wektor3 ] {
	const krawedz = bryla.krawedzie.find( ( [ a, b ] ) => a === 0 || b === 0 );
	const w0 = bryla.wierzcholki[0];
	const w1 = krawedz === undefined ? undefined : bryla.wierzcholki[krawedz[0] === 0 ? krawedz[1] : krawedz[0]];
	if ( w0 === undefined || w1 === undefined ) throw new Error( "ulozenie: bryła bez wierzchołka 0 albo bez jego krawędzi" );
	return [ w0, w1 ];
}
