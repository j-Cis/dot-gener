// @project-metadata
// Path: site/common/geom3d/osie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { iloczynSkalarny, type Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Pula 13 osi przez początek układu i 13 płaszczyzn do nich prostopadłych (⊥x … ⊥s). Nazwy i kierunki osi jak
 * w drafts/ŹRÓDŁO_NAZW.ts.txt. Oś to cała prosta (−∞ … 0 … +∞); kierunek podany tu wskazuje jej koniec „+”, przy którym
 * stoi nazwa; koniec „−” leży naprzeciw:
 * - x, y, z — osie przez środki ścian sześcianu (osie układu), końce pX±, pY±, pZ±;
 * - t, u, v, w — osie przez wierzchołki sześcianu, końce pT″±, pU″±, pV″±, pW″±; końce „+” to wierzchołki
 *   czworościanu foremnego (suma równa 0, każda para pod kątem 109.47°);
 * - e, f, k, l, r, s — osie przez środki krawędzi sześcianu, końce pE±, pF±, pK±, pL±, pR±, pS±; parami prostopadłe
 *   do osi układu: e, f ⊥ x (w płaszczyźnie YZ), k, l ⊥ y (w XZ), r, s ⊥ z (w XY). Koniec „+” to środek krawędzi
 *   równoległej do tej osi układu, np. dla e: pE⁺ = (0, 1, 1) — środek krawędzi od pW″⁻ do pT″⁺.
 *
 * Osie a … d, g … j, m … q z drafts/ŹRÓDŁO_NAZW.ts.txt (przez środki krawędzi faz) nie są w tej puli; pokazuje je
 * element „odcinki”.
 */
export const OSIE = {
	v: [ -1, -1, 1 ],
	t: [ 1, 1, 1 ],
	x: [ 1, 0, 0 ], // (-)->(+):  0,0
	y: [ 0, 1, 0 ], // (-)->(+): -90, 0
	z: [ 0, 0, 1 ], // -90, 90
	u: [ -1, 1, -1 ],
	w: [ 1, -1, -1 ],
	e: [ 0, 1, 1 ],
	f: [ 0, 1, -1 ],
	k: [ -1, 0, 1 ],
	l: [ 1, 0, 1 ],
	r: [ 1, 1, 0 ],
	s: [ -1, 1, 0 ],
} as const satisfies Readonly<Record<string, Wektor3>>;

export type NazwaOsi = keyof typeof OSIE;

/** Nazwy osi w kolejności puli. */
export const NAZWY_OSI = Object.keys( OSIE ) as NazwaOsi[];

/** Czy tekst (np. wartość z listy wyboru) jest nazwą osi. */
export const czyNazwaOsi = ( t: string ): t is NazwaOsi => NAZWY_OSI.some( ( n ) => n === t );

/** Płaszczyzna prostopadła do osi: „⊥x” = x = 0, „⊥t” = x + y + z = 0 itd. */
export type NazwaPlaszczyzny = `⊥${NazwaOsi}`;

/** Gdzie blokujemy wierzchołek: na osi albo na płaszczyźnie. */
export type Blokada = NazwaOsi | NazwaPlaszczyzny;

export const plaszczyzna = ( os: NazwaOsi ): NazwaPlaszczyzny => `⊥${os}`;

/** Wszystkie blokady: najpierw 13 osi, potem 13 płaszczyzn. */
export const BLOKADY: readonly Blokada[] = [ ...NAZWY_OSI, ...NAZWY_OSI.map( plaszczyzna ) ];

/** Czy tekst (np. wartość z listy wyboru) jest nazwą blokady. */
export const czyBlokada = ( t: string ): t is Blokada => BLOKADY.some( ( b ) => b === t );

/** Rozbiór blokady: oś albo płaszczyzna i oś, od której pochodzi (dla płaszczyzny — jej normalna). */
export function rozbierzBlokade( b: Blokada ): readonly [ rodzaj: "os" | "plaszczyzna", os: NazwaOsi ] {
	for ( const n of NAZWY_OSI ) {
		if ( b === n ) return [ "os", n ];
		if ( b === plaszczyzna( n ) ) return [ "plaszczyzna", n ];
	}
	throw new Error( `rozbierzBlokade: nieznana blokada ${b}` );
}

/** Równanie płaszczyzny ⊥os w zapisie jak „x − y + z = 0”. */
export function rownaniePlaszczyzny( os: NazwaOsi ): string {
	const [ x, y, z ] = OSIE[os];
	const skladniki = ( [ [ x, "x" ], [ y, "y" ], [ z, "z" ] ] as const ).filter( ( [ a ] ) => a !== 0 );
	const tekst = skladniki.map( ( [ a, zmienna ], k ) => k === 0 ? ( a < 0 ? `−${zmienna}` : zmienna ) : `${a < 0 ? "−" : "+"} ${zmienna}` ).join( " " );
	return `${tekst} = 0`;
}

/** Osie leżące w płaszczyźnie ⊥os (iloczyn skalarny kierunków równy 0). */
export function osieWPlaszczyznie( os: NazwaOsi ): NazwaOsi[] {
	return NAZWY_OSI.filter( ( n ) => n !== os && iloczynSkalarny( OSIE[n], OSIE[os] ) === 0 );
}
