// @project-metadata
// Path: site/client/scena-3d/obiekty-dziedziny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, type Object3D } from "three";
import { type Dziedzina, krokSiatki, type Przedzial } from "@/site/client/scena-3d/dziedzina.ts";
import type { Ustawienia3D } from "@/site/client/scena-3d/ustawienia.ts";

/**
 * Obiekty dziedziny (nazwa jak w Desmos 3D: „domain objects”) — pudło, osie, delikatne przekątne i siatka płaszczyzny
 * z = 0. Współrzędne są w jednostkach danych; skalę do pudła sceny nadaje grupa nadrzędna (scena.ts).
 */

/** Kolory osi x, y, z — czerwony, zielony i niebieski z palety Desmos. */
export const KOLORY_OSI = [ "#c74440", "#388c46", "#2d70b3" ] as const satisfies readonly [ x: string, y: string, z: string ];
const KOLOR_PUDLA = "#8a8b98";
const KOLOR_SIATKI = "#3a3c4a";
const KOLOR_PRZEKATNYCH = "#9a9cab";

/** Kierunki przekątnych w jednostkach danych; każda prosta biegnie przez początek układu w obie strony. */
const PRZEKATNE = [ [ 1, 1, 1 ], [ -1, 1, 1 ], [ -1, -1, 1 ], [ 1, -1, 1 ] ] as const satisfies readonly (readonly [ x: number, y: number, z: number ])[];

/** Odcinki jako płaska lista współrzędnych: x1, y1, z1, x2, y2, z2, … */
type Odcinki = number[];

const zawiera = ( [ a, b ]: Przedzial, v: number ): boolean => a <= v && v <= b;

function linie( odcinki: Odcinki, kolor: string, krycie = 1 ): LineSegments {
	const geometria = new BufferGeometry();
	geometria.setAttribute( "position", new Float32BufferAttribute( odcinki, 3 ) );
	return new LineSegments( geometria, new LineBasicMaterial( { color: kolor, transparent: krycie < 1, opacity: krycie } ) );
}

/** 12 krawędzi pudła. */
function pudlo( [ [ x0, x1 ], [ y0, y1 ], [ z0, z1 ] ]: Dziedzina ): Odcinki {
	const wynik: Odcinki = [];
	for ( const y of [ y0, y1 ] ) for ( const z of [ z0, z1 ] ) wynik.push( x0, y, z, x1, y, z );
	for ( const x of [ x0, x1 ] ) for ( const z of [ z0, z1 ] ) wynik.push( x, y0, z, x, y1, z );
	for ( const x of [ x0, x1 ] ) for ( const y of [ y0, y1 ] ) wynik.push( x, y, z0, x, y, z1 );
	return wynik;
}

/** Wielokrotności kroku leżące w przedziale. */
function podzialka( p: Przedzial ): number[] {
	const krok = krokSiatki( p );
	const wynik: number[] = [];
	for ( let i = Math.ceil( p[0] / krok ); i * krok <= p[1]; i++ ) wynik.push( i * krok );
	return wynik;
}

/** Siatka na płaszczyźnie z = 0 (bez linii osi — te rysuje `osie`). */
function siatka( [ x, y ]: Dziedzina ): Odcinki {
	const wynik: Odcinki = [];
	for ( const v of podzialka( x ) ) if ( v !== 0 ) wynik.push( v, y[0], 0, v, y[1], 0 );
	for ( const v of podzialka( y ) ) if ( v !== 0 ) wynik.push( x[0], v, 0, x[1], v, 0 );
	return wynik;
}

/** Odcinek osi `i` (0 = x, 1 = y, 2 = z) albo null, gdy oś nie przechodzi przez pudło. */
export function odcinekOsi( d: Dziedzina, i: 0 | 1 | 2 ): Odcinki | null {
	const pozostale = d.filter( ( _, j ) => j !== i );
	if ( !pozostale.every( ( p ) => zawiera( p, 0 ) ) ) return null;
	const [ a, b ] = d[i];
	const p0 = [ 0, 0, 0 ], p1 = [ 0, 0, 0 ];
	p0[i] = a;
	p1[i] = b;
	return [ ...p0, ...p1 ];
}

/**
 * Prosta przez początek układu o kierunku `k`, przycięta do pudła; null, gdy pudła nie przecina.
 * Dla każdej osi i z k[i] ≠ 0 parametr t musi spełniać min ≤ t·k[i] ≤ max — część wspólna tych przedziałów to odcinek.
 */
function przekatna( d: Dziedzina, k: readonly [ number, number, number ] ): Odcinki | null {
	let od = -Infinity, doT = Infinity;
	for ( const i of [ 0, 1, 2 ] as const ) {
		const [ a, b ] = d[i];
		const s = k[i];
		if ( s === 0 ) {
			if ( !zawiera( d[i], 0 ) ) return null;
			continue;
		}
		od = Math.max( od, Math.min( a / s, b / s ) );
		doT = Math.min( doT, Math.max( a / s, b / s ) );
	}
	if ( !( od < doT ) ) return null;
	return [ od * k[0], od * k[1], od * k[2], doT * k[0], doT * k[1], doT * k[2] ];
}

/** Grupa obiektów dziedziny według ustawień. Zwalniaj ją przez `zwolnijObiekty`. */
export function obiektyDziedziny( d: Dziedzina, u: Ustawienia3D ): Group {
	const grupa = new Group();
	if ( u.pudlo ) grupa.add( linie( pudlo( d ), KOLOR_PUDLA, 0.7 ) );
	if ( u.plaszczyzna && zawiera( d[2], 0 ) ) grupa.add( linie( siatka( d ), KOLOR_SIATKI ) );
	if ( u.przekatne ) {
		const odcinki = PRZEKATNE.flatMap( ( k ) => przekatna( d, k ) ?? [] );
		if ( odcinki.length > 0 ) grupa.add( linie( odcinki, KOLOR_PRZEKATNYCH, 0.35 ) );
	}
	if ( u.osie ) {
		for ( const i of [ 0, 1, 2 ] as const ) {
			const odcinek = odcinekOsi( d, i );
			if ( odcinek ) grupa.add( linie( odcinek, KOLORY_OSI[i] ) );
		}
	}
	return grupa;
}

/** Zwalnia geometrię i materiały grupy (pamięć karty graficznej). */
export function zwolnijObiekty( grupa: Object3D ): void {
	grupa.traverse( ( o ) => {
		if ( !( o instanceof LineSegments ) ) return;
		o.geometry.dispose();
		for ( const m of Array.isArray( o.material ) ? o.material : [ o.material ] ) m.dispose();
	} );
}
