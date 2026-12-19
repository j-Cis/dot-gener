// @project-metadata
// Path: code/geom3d/obrot-wokol-osi.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { dlugosc, iloczynSkalarny, iloczynWektorowy, normuj, razy, roznica, suma, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Obrót wokół osi przez początek układu i warunki na kąt obrotu. Kąty są w radianach, dodatnie zgodnie z regułą
 * prawej dłoni względem kierunku osi `a` (jak w three.js).
 */

/** Tolerancja dla współrzędnych rzędu 1. */
const EPS = 1e-7;

/** Punkt `p` obrócony wokół osi o kierunku `a` o kąt `kat` (wzór Rodriguesa). */
export function obrocWokolOsi( p: Wektor3, a: Wektor3, kat: number ): Wektor3 {
	const k = normuj( a );
	const c = Math.cos( kat ), s = Math.sin( kat );
	return suma( suma( razy( p, c ), razy( iloczynWektorowy( k, p ), s ) ), razy( k, iloczynSkalarny( k, p ) * ( 1 - c ) ) );
}

/**
 * Kąty obrotu wokół osi `a`, po których punkt `p` leży na prostej o kierunku `d` (na jednym albo drugim jej końcu).
 * Obrót nie zmienia kąta między punktem a osią, więc trafienie jest możliwe tylko wtedy, gdy ten kąt równa się kątowi
 * między osią a jednym z końców prostej. Punkt leżący na osi niczego nie ustala — dla niego wynik jest pusty.
 */
export function katyNaProsta( p: Wektor3, a: Wektor3, d: Wektor3 ): number[] {
	const k = normuj( a ), r = dlugosc( p );
	const pp = prostopadla( p, k );
	if ( dlugosc( pp ) < EPS * Math.max( 1, r ) ) return [];
	const cosP = iloczynSkalarny( p, k ) / r;
	const wynik: number[] = [];
	for ( const koniec of [ normuj( d ), razy( normuj( d ), -1 ) ] ) {
		if ( Math.abs( iloczynSkalarny( koniec, k ) - cosP ) > EPS ) continue;
		wynik.push( katMiedzy( pp, prostopadla( razy( koniec, r ), k ), k ) );
	}
	return wynik;
}

/**
 * Kąty obrotu wokół osi `a`, po których punkt `p` leży w płaszczyźnie przez początek układu o normalnej `n`.
 * Warunek ma postać A cos ψ + B sin ψ = C, więc rozwiązania są zwykle dwa (albo jedno, albo żadne).
 * „zawsze” — gdy płaszczyzna jest prostopadła do osi, a punkt leży w niej przy każdym obrocie.
 */
export function katyNaPlaszczyzne( p: Wektor3, a: Wektor3, n: Wektor3 ): number[] | "zawsze" {
	const k = normuj( a ), nn = normuj( n );
	const pp = prostopadla( p, k );
	if ( dlugosc( pp ) < EPS * Math.max( 1, dlugosc( p ) ) ) return [];
	const A = iloczynSkalarny( pp, nn );
	const B = iloczynSkalarny( iloczynWektorowy( k, pp ), nn );
	const C = -iloczynSkalarny( p, k ) * iloczynSkalarny( k, nn );
	const R = Math.hypot( A, B );
	if ( R < EPS ) return Math.abs( C ) < EPS ? "zawsze" : [];
	if ( Math.abs( C ) > R + EPS ) return [];
	const srodek = Math.atan2( B, A );
	const rozrzut = Math.acos( Math.min( 1, Math.max( -1, C / R ) ) );
	return rozrzut < EPS ? [ srodek ] : [ srodek - rozrzut, srodek + rozrzut ];
}

/** Część wektora prostopadła do osi jednostkowej `k`. */
const prostopadla = ( v: Wektor3, k: Wektor3 ): Wektor3 => roznica( v, razy( k, iloczynSkalarny( v, k ) ) );

/** Kąt obrotu wokół osi `k`, który przenosi kierunek `u` na kierunek `v` (oba prostopadłe do osi). */
const katMiedzy = ( u: Wektor3, v: Wektor3, k: Wektor3 ): number => Math.atan2( iloczynSkalarny( iloczynWektorowy( u, v ), k ), iloczynSkalarny( u, v ) );
