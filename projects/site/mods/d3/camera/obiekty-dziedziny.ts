// @project-metadata
// Path: code/scena-3d/obiekty-dziedziny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { BufferGeometry, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments } from "three";
import { type Dziedzina, krokSiatki, type Przedzial } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { Ustawienia3D } from "@/projects/site/mods/d3/camera/ustawienia.ts";
import { type NazwaOsi, OSIE } from "@/projects/site/mods/d3/geom/osie.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Obiekty dziedziny (nazwa jak w Desmos 3D: „domain objects”) — pudło, osie, delikatne przekątne i siatka płaszczyzny
 * z = 0. Współrzędne są w jednostkach danych; skalę do pudła sceny nadaje grupa nadrzędna (scena.ts).
 */

/** Kolory osi x, y, z — czerwony, zielony i niebieski (osie.md). */
export const KOLORY_OSI = [ "#c4433f", "#388c46", "#2d70b3" ] as const satisfies readonly [ x: string, y: string, z: string ];
const KOLOR_PUDLA = "#8a8b98";
/** Krycie krawędzi pudła — to samo mają krawędzie ośmiościanu z punktów ścianowych. */
const KRYCIE_PUDLA = 0.7;
const KOLOR_SIATKI = "#3a3c4a";
/** Kolor kresek-cięć przez wierzchołki pudła (przekątnych ścian) — delikatny szary. */
const KOLOR_PRZEKATNYCH = "#9a9cab";
/** Kolory osi u, v, w — jak emoji z oznaczeń: ⬜ biały, 🟫 brązowy, 🟨 żółty (te same co punkty pU, pV, pW). */
const KOLORY_UVW = { u: "#dedede", v: "#9b5e3b", w: "#e0b329" } as const satisfies { readonly [N in "u" | "v" | "w"]: string };
/**
 * Kolory osi przez środki krawędzi (osie.md): odcienie koloru osi układu, do której są prostopadłe — e, f ⊥ x
 * (czerwone), k, l ⊥ y (zielone), r, s ⊥ z (niebieskie); jaśniejszy dla e, k, r, ciemniejszy dla f, l, s.
 */
const KOLORY_KRAWEDZIOWYCH = {
	e: "#e07b77",
	f: "#962f2b",
	k: "#6bb876",
	l: "#25693a",
	r: "#6aa1d8",
	s: "#1d4f85",
} as const satisfies { readonly [N in "e" | "f" | "k" | "l" | "r" | "s"]: string };
/** Kolor cienkich kresek przez połowy krawędzi pudła — szary, bo każda łączy końce dwóch różnych osi e … s. */
const KOLOR_POLOW = "#7d8597";
/** Kolor przekątnej t — fiolet, odróżnialny od kolorów osi x, y, z. */
const KOLOR_T = "#a24bff";

/** Przekątna: [nazwa, kierunek w jednostkach danych, kolor, krycie linii]. */
export type Przekatna = readonly [ nazwa: NazwaOsi, kierunek: Wektor3, kolor: string, krycie: number ];

/** Wygląd delikatnych osi (wszystkie z puli osie.ts poza x, y, z): [kolor, krycie]. Przekątna t jest wyraźniejsza. */
const WYGLAD_PRZEKATNYCH: { readonly [N in Exclude<NazwaOsi, "x" | "y" | "z">]: readonly [ kolor: string, krycie: number ] } = {
	t: [ KOLOR_T, 0.8 ],
	u: [ KOLORY_UVW.u, 0.35 ],
	v: [ KOLORY_UVW.v, 0.35 ],
	w: [ KOLORY_UVW.w, 0.35 ],
	e: [ KOLORY_KRAWEDZIOWYCH.e, 0.3 ],
	f: [ KOLORY_KRAWEDZIOWYCH.f, 0.3 ],
	k: [ KOLORY_KRAWEDZIOWYCH.k, 0.3 ],
	l: [ KOLORY_KRAWEDZIOWYCH.l, 0.3 ],
	r: [ KOLORY_KRAWEDZIOWYCH.r, 0.3 ],
	s: [ KOLORY_KRAWEDZIOWYCH.s, 0.3 ],
};

/**
 * Delikatne osie przez początek układu (pula w osie.ts): przekątne pudła t, u, v, w i — parami, w płaszczyznach
 * układu — kierunki przekątnych ścian: r, s w XY, k, l w XZ, e, f w YZ. Każda prosta biegnie w obie strony;
 * nazwa stoi przy końcu „+” (v = [−1, −1, 1] to ta sama prosta co [1, 1, −1]).
 */
export const PRZEKATNE: readonly Przekatna[] = ( Object.keys( WYGLAD_PRZEKATNYCH ) as (keyof typeof WYGLAD_PRZEKATNYCH)[] ).map( ( n ) => [
	n,
	OSIE[n],
	...WYGLAD_PRZEKATNYCH[n],
] );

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

/**
 * Krycie cienkich kresek-cięć pudła. Kreski przez połowy krawędzi (KOLOR_POLOW) i kreski przez wierzchołki
 * (KOLOR_PRZEKATNYCH) są szare.
 */
const KRYCIE_CIEC = 0.25;

const polowa = ( [ a, b ]: Przedzial ): number => ( a + b ) / 2;

/**
 * 24 kreski łączące połowy krawędzi pudła. Przy każdym z 8 wierzchołków schodzą się 3 krawędzie; ich połowy łączymy
 * w trójkąt (np. przy pT″⁺: pE⁺, pK⁺, pR⁺). To cięcia pudła płaszczyznami T±², U±², V±², W±² (środki pT′±, pU′±, pV′±, pW′±).
 * Każda kreska leży na ścianie pudła, a 4 kreski jednej ściany tworzą kwadrat wpisany w tę ścianę.
 */
function polowyKrawedzi( [ x, y, z ]: Dziedzina ): Odcinki {
	const wynik: Odcinki = [];
	const sx = polowa( x ), sy = polowa( y ), sz = polowa( z );
	for ( const a of x ) {
		for ( const b of y ) {
			for ( const c of z ) {
				// połowy krawędzi wychodzących z wierzchołka (a, b, c): wzdłuż x, wzdłuż y i wzdłuż z
				const px = [ sx, b, c ], py = [ a, sy, c ], pz = [ a, b, sz ];
				wynik.push( ...px, ...py, ...py, ...pz, ...pz, ...px );
			}
		}
	}
	return wynik;
}

/**
 * Cięcia pudła płaszczyznami T±¹, U±¹, V±¹, W±¹ (środki pT±, pU±, pV±, pW±). Każda z nich przechodzi przez 3 wierzchołki pudła:
 * sąsiadów jednego wierzchołka po krawędziach (np. T⁺¹ przez pU″⁻, pV″⁻, pW″⁻ — sąsiadów pT″⁺). Tnie więc pudło
 * w trójkąt, którego boki to przekątne ścian. 8 trójkątów ma 24 boki, ale każda przekątna ściany należy do dwóch
 * takich płaszczyzn — rysujemy więc 12 różnych kresek: obie przekątne każdej ściany. Razem to krawędzie dwóch
 * czworościanów foremnych: pT″⁺ pU″⁺ pV″⁺ pW″⁺ i pT″⁻ pU″⁻ pV″⁻ pW″⁻.
 */
function cieciaPrzezWierzcholki( [ x, y, z ]: Dziedzina ): Odcinki {
	const [ x0, x1 ] = x, [ y0, y1 ] = y, [ z0, z1 ] = z;
	const wynik: Odcinki = [];
	for ( const a of x ) wynik.push( a, y0, z0, a, y1, z1, a, y0, z1, a, y1, z0 ); // ściany x = a
	for ( const b of y ) wynik.push( x0, b, z0, x1, b, z1, x0, b, z1, x1, b, z0 ); // ściany y = b
	for ( const c of z ) wynik.push( x0, y0, c, x1, y1, c, x0, y1, c, x1, y0, c ); // ściany z = c
	return wynik;
}

/**
 * 12 krawędzi ośmiościanu foremnego z punktów ścianowych pudła (pX±, pY±, pZ±): każdy punkt łączymy z czterema
 * pozostałymi poza przeciwległym. Połowy tych krawędzi to punkty pTˣ⁰ … pWᶻ⁰, a ściany ośmiościanu leżą
 * w płaszczyznach T±¹, U±¹, V±¹, W±¹ (środki ścian to pT±, pU±, pV±, pW±).
 */
function osmioscian( [ x, y, z ]: Dziedzina ): Odcinki {
	const sx = polowa( x ), sy = polowa( y ), sz = polowa( z );
	/** Pary przeciwległych punktów ścianowych: na osi x, y i z. */
	const pary: readonly (readonly [ Wektor3, Wektor3 ])[] = [
		[ [ x[0], sy, sz ], [ x[1], sy, sz ] ],
		[ [ sx, y[0], sz ], [ sx, y[1], sz ] ],
		[ [ sx, sy, z[0] ], [ sx, sy, z[1] ] ],
	];
	const wynik: Odcinki = [];
	pary.forEach( ( para, i ) => {
		for ( const inna of pary.slice( i + 1 ) ) for ( const a of para ) for ( const b of inna ) wynik.push( ...a, ...b );
	} );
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
export function przekatna( d: Dziedzina, k: readonly [ number, number, number ] ): Odcinki | null {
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

/** Grupa obiektów dziedziny według ustawień. Zwalniaj ją przez `zwolnij` (zwolnij.ts). */
export function obiektyDziedziny( d: Dziedzina, u: Ustawienia3D ): Group {
	const grupa = new Group();
	if ( u.pudlo ) grupa.add( linie( pudlo( d ), KOLOR_PUDLA, KRYCIE_PUDLA ) );
	if ( u.osmioscian ) grupa.add( linie( osmioscian( d ), KOLOR_PUDLA, KRYCIE_PUDLA ) );
	if ( u.polowyKrawedzi ) grupa.add( linie( polowyKrawedzi( d ), KOLOR_POLOW, KRYCIE_CIEC ) );
	if ( u.cieciaPrzezWierzcholki ) grupa.add( linie( cieciaPrzezWierzcholki( d ), KOLOR_PRZEKATNYCH, KRYCIE_CIEC ) );
	if ( u.plaszczyzna && zawiera( d[2], 0 ) ) grupa.add( linie( siatka( d ), KOLOR_SIATKI ) );
	if ( u.przekatne ) {
		for ( const [ , kierunek, kolor, krycie ] of PRZEKATNE ) {
			const odcinek = przekatna( d, kierunek );
			if ( odcinek ) grupa.add( linie( odcinek, kolor, krycie ) );
		}
	}
	if ( u.osie ) {
		for ( const i of [ 0, 1, 2 ] as const ) {
			const odcinek = odcinekOsi( d, i );
			if ( odcinek ) grupa.add( linie( odcinek, KOLORY_OSI[i] ) );
		}
	}
	return grupa;
}
