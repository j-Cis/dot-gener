// @project-metadata
// Path: site/common/geom3d/scianki-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { RodzinaEmoji } from "@/site/common/geom3d/rodzina-emoji.ts";
import type { Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Nazwane ścianki sześcianu o wierzchołkach (±1, ±1, ±1) — z drafts/ŹRÓDŁO_NAZW.ts.txt (λ = 1): nazwa → [rogi po
 * obwodzie, rodzina]. Rodzina to kolor z emoji nazwy. Każda ścianka jest płaska i wypukła, a jej rogi to nazwane
 * punkty (punkty-szescianu.ts) — sprawdzone przy przenoszeniu ze źródła.
 */
export const SCIANKI_SZESCIANU = {
	"fh1 Z⁺ hex": [ [ [ -1, 1, 1 ], [ -1, -1, 1 ], [ 1, -1, 1 ], [ 1, 1, 1 ] ], "z" ],
	"fh2 Z⁻ hex": [ [ [ 1, -1, -1 ], [ 1, 1, -1 ], [ -1, 1, -1 ], [ -1, -1, -1 ] ], "z" ],
	"fh3 Y⁺ hex": [ [ [ -1, 1, 1 ], [ -1, 1, -1 ], [ 1, 1, -1 ], [ 1, 1, 1 ] ], "y" ],
	"fh4 Y⁻ hex": [ [ [ 1, -1, -1 ], [ 1, -1, 1 ], [ -1, -1, 1 ], [ -1, -1, -1 ] ], "y" ],
	"fh5 X⁺ hex": [ [ [ 1, -1, -1 ], [ 1, 1, -1 ], [ 1, 1, 1 ], [ 1, -1, 1 ] ], "x" ],
	"fh6 X⁻ hex": [ [ [ -1, 1, 1 ], [ -1, -1, 1 ], [ -1, -1, -1 ], [ -1, 1, -1 ] ], "x" ],
	"fo1 T⁺ oct": [ [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ 1, 0, 0 ] ], "t" ],
	"fo2 T⁻ oct": [ [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ -1, 0, 0 ] ], "t" ],
	"fo3 U⁺ oct": [ [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], "u" ],
	"fo4 U⁻ oct": [ [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], "u" ],
	"fo5 V⁺ oct": [ [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ -1, 0, 0 ] ], "v" ],
	"fo6 V⁻ oct": [ [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ 1, 0, 0 ] ], "v" ],
	"fo7 W⁺ oct": [ [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], "w" ],
	"fo8 W⁻ oct": [ [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], "w" ],
	"ffh1 T′⁺ faz": [ [ [ 0, 1, 1 ], [ 1, 0, 1 ], [ 1, 1, 0 ] ], "t" ],
	"ffh2 T′⁻ faz": [ [ [ 0, -1, -1 ], [ -1, 0, -1 ], [ -1, -1, 0 ] ], "t" ],
	"ffh3 U′⁺ faz": [ [ [ 0, 1, -1 ], [ -1, 0, -1 ], [ -1, 1, 0 ] ], "u" ],
	"ffh4 U′⁻ faz": [ [ [ 0, -1, 1 ], [ 1, 0, 1 ], [ 1, -1, 0 ] ], "u" ],
	"ffh5 V′⁺ faz": [ [ [ 0, -1, 1 ], [ -1, 0, 1 ], [ -1, -1, 0 ] ], "v" ],
	"ffh6 V′⁻ faz": [ [ [ 0, 1, -1 ], [ 1, 0, -1 ], [ 1, 1, 0 ] ], "v" ],
	"ffh7 W′⁺ faz": [ [ [ 0, -1, -1 ], [ 1, 0, -1 ], [ 1, -1, 0 ] ], "w" ],
	"ffh8 W′⁻ faz": [ [ [ 0, 1, 1 ], [ -1, 0, 1 ], [ -1, 1, 0 ] ], "w" ],
	"fhZ Z⁰ hex": [ [ [ -1, -1, 0 ], [ -1, 1, 0 ], [ 1, 1, 0 ], [ 1, -1, 0 ] ], "z" ],
	"fhY Y⁰ hex": [ [ [ -1, 0, -1 ], [ 1, 0, -1 ], [ 1, 0, 1 ], [ -1, 0, 1 ] ], "y" ],
	"fhX X⁰ hex": [ [ [ 0, 1, -1 ], [ 0, -1, -1 ], [ 0, -1, 1 ], [ 0, 1, 1 ] ], "x" ],
	"foT T⁰ oct": [ [ [ 1, -1, 0 ], [ 1, 0, -1 ], [ 0, 1, -1 ], [ -1, 1, 0 ], [ -1, 0, 1 ], [ 0, -1, 1 ] ], "t" ],
	"foU U⁰ oct": [ [ [ 1, 1, 0 ], [ 0, 1, 1 ], [ -1, 0, 1 ], [ -1, -1, 0 ], [ 0, -1, -1 ], [ 1, 0, -1 ] ], "u" ],
	"foV V⁰ oct": [ [ [ -1, 1, 0 ], [ -1, 0, -1 ], [ 0, -1, -1 ], [ 1, -1, 0 ], [ 1, 0, 1 ], [ 0, 1, 1 ] ], "v" ],
	"foW W⁰ oct": [ [ [ 1, 1, 0 ], [ 1, 0, 1 ], [ 0, -1, 1 ], [ -1, -1, 0 ], [ -1, 0, -1 ], [ 0, 1, -1 ] ], "w" ],
} as const satisfies Readonly<Record<string, readonly [ rogi: readonly Wektor3[], rodzina: RodzinaEmoji ]>>;

export type NazwaScianki = keyof typeof SCIANKI_SZESCIANU;

/** Nazwy ścianek w kolejności z pliku źródłowego. */
export const NAZWY_SCIANEK = Object.keys( SCIANKI_SZESCIANU ) as NazwaScianki[];
