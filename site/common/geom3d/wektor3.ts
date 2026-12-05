// @project-metadata
// Path: site/common/geom3d/wektor3.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

/** Wektor (albo punkt) w przestrzeni 3D. */
export type Wektor3 = readonly [ x: number, y: number, z: number ];

export const roznica = ( a: Wektor3, b: Wektor3 ): Wektor3 => [ a[0] - b[0], a[1] - b[1], a[2] - b[2] ];

export const suma = ( a: Wektor3, b: Wektor3 ): Wektor3 => [ a[0] + b[0], a[1] + b[1], a[2] + b[2] ];

/** Wektor razy liczba. */
export const razy = ( a: Wektor3, k: number ): Wektor3 => [ a[0] * k, a[1] * k, a[2] * k ];

export const iloczynSkalarny = ( a: Wektor3, b: Wektor3 ): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const iloczynWektorowy = ( a: Wektor3, b: Wektor3 ): Wektor3 => [ a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0] ];

export const dlugosc = ( a: Wektor3 ): number => Math.hypot( a[0], a[1], a[2] );

/** Wektor o tym samym kierunku i długości 1. */
export function normuj( a: Wektor3 ): Wektor3 {
	const d = dlugosc( a );
	return [ a[0] / d, a[1] / d, a[2] / d ];
}
