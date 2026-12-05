// @project-metadata
// Path: site/client/scena-3d/dziedzina.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

/** Przedział widoczny na jednej osi: [min, max]. */
export type Przedzial = readonly [ min: number, max: number ];

/**
 * Dziedzina: przedziały widoczne na osiach x, y, z. Scena sprowadza ją do pudła o stałym rozmiarze (scena.ts).
 * ZOOM powiększa obraz kamerą i dziedziny nie zmienia — inaczej niż w Desmos 3D, gdzie przybliżanie zawęża dziedzinę.
 */
export type Dziedzina = readonly [ x: Przedzial, y: Przedzial, z: Przedzial ];

/** Dziedzina sześcienna: na każdej osi od −r do r. */
export const dziedzinaSymetryczna = ( r: number ): Dziedzina => [ [ -r, r ], [ -r, r ], [ -r, r ] ];

/** Dziedzina domyślna jak w Desmos 3D: od −10 do 10 na każdej osi. */
export const DZIEDZINA_DOMYSLNA: Dziedzina = dziedzinaSymetryczna( 10 );

/** „Okrągły” krok siatki: 1, 2 albo 5 razy potęga 10, tak by na przedział przypadało około `ile` kroków. */
export function krokSiatki( [ a, b ]: Przedzial, ile = 10 ): number {
	const surowy = ( b - a ) / ile;
	const potega = 10 ** Math.floor( Math.log10( surowy ) );
	const m = surowy / potega;
	return ( m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10 ) * potega;
}
