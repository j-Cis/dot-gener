// @project-metadata
// Path: code/geom3d/scianki-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { RodzinaEmoji } from "@/projects/site/mods/d3/geom/rodzina-emoji.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Nazwane ścianki sześcianu o wierzchołkach (±1, ±1, ±1): nazwa → [rogi po obwodzie, rodzina]. Nazwy jak w
 * projects/GRID3D/ŹRÓDŁO_NAZW.html (np. Z⁺, T⁺, T′⁺, Z⁰), rogi i kolejność z projects/GRID3D/ŹRÓDŁO_NAZW.html (λ = 1). Rodzina to kolor
 * z emoji nazwy. Każda ścianka jest płaska i wypukła, a jej rogi to nazwane punkty (punkty-szescianu.ts) — sprawdzone
 * przy przenoszeniu ze źródła.
 */
export const SCIANKI_SZESCIANU = {
	"Z⁺": [ [ [ -1, 1, 1 ], [ -1, -1, 1 ], [ 1, -1, 1 ], [ 1, 1, 1 ] ], "z" ],
	"Z⁻": [ [ [ 1, -1, -1 ], [ 1, 1, -1 ], [ -1, 1, -1 ], [ -1, -1, -1 ] ], "z" ],
	"Y⁺": [ [ [ -1, 1, 1 ], [ -1, 1, -1 ], [ 1, 1, -1 ], [ 1, 1, 1 ] ], "y" ],
	"Y⁻": [ [ [ 1, -1, -1 ], [ 1, -1, 1 ], [ -1, -1, 1 ], [ -1, -1, -1 ] ], "y" ],
	"X⁺": [ [ [ 1, -1, -1 ], [ 1, 1, -1 ], [ 1, 1, 1 ], [ 1, -1, 1 ] ], "x" ],
	"X⁻": [ [ [ -1, 1, 1 ], [ -1, -1, 1 ], [ -1, -1, -1 ], [ -1, 1, -1 ] ], "x" ],
	"T⁺": [ [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ 1, 0, 0 ] ], "t" ],
	"T⁻": [ [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ -1, 0, 0 ] ], "t" ],
	"V⁺": [ [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], "v" ],
	"V⁻": [ [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], "v" ],
	"W⁺": [ [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ -1, 0, 0 ] ], "w" ],
	"W⁻": [ [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ 1, 0, 0 ] ], "w" ],
	"U⁺": [ [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], "u" ],
	"U⁻": [ [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], "u" ],
	"T′⁺": [ [ [ 0, 1, 1 ], [ 1, 0, 1 ], [ 1, 1, 0 ] ], "t" ],
	"T′⁻": [ [ [ 0, -1, -1 ], [ -1, 0, -1 ], [ -1, -1, 0 ] ], "t" ],
	"V′⁺": [ [ [ 0, 1, -1 ], [ -1, 0, -1 ], [ -1, 1, 0 ] ], "v" ],
	"V′⁻": [ [ [ 0, -1, 1 ], [ 1, 0, 1 ], [ 1, -1, 0 ] ], "v" ],
	"W′⁺": [ [ [ 0, -1, 1 ], [ -1, 0, 1 ], [ -1, -1, 0 ] ], "w" ],
	"W′⁻": [ [ [ 0, 1, -1 ], [ 1, 0, -1 ], [ 1, 1, 0 ] ], "w" ],
	"U′⁺": [ [ [ 0, -1, -1 ], [ 1, 0, -1 ], [ 1, -1, 0 ] ], "u" ],
	"U′⁻": [ [ [ 0, 1, 1 ], [ -1, 0, 1 ], [ -1, 1, 0 ] ], "u" ],
	"Z⁰": [ [ [ -1, -1, 0 ], [ -1, 1, 0 ], [ 1, 1, 0 ], [ 1, -1, 0 ] ], "z" ],
	"Y⁰": [ [ [ -1, 0, -1 ], [ 1, 0, -1 ], [ 1, 0, 1 ], [ -1, 0, 1 ] ], "y" ],
	"X⁰": [ [ [ 0, 1, -1 ], [ 0, -1, -1 ], [ 0, -1, 1 ], [ 0, 1, 1 ] ], "x" ],
	"T⁰": [ [ [ 1, -1, 0 ], [ 1, 0, -1 ], [ 0, 1, -1 ], [ -1, 1, 0 ], [ -1, 0, 1 ], [ 0, -1, 1 ] ], "t" ],
	"V⁰": [ [ [ 1, 1, 0 ], [ 0, 1, 1 ], [ -1, 0, 1 ], [ -1, -1, 0 ], [ 0, -1, -1 ], [ 1, 0, -1 ] ], "v" ],
	"W⁰": [ [ [ -1, 1, 0 ], [ -1, 0, -1 ], [ 0, -1, -1 ], [ 1, -1, 0 ], [ 1, 0, 1 ], [ 0, 1, 1 ] ], "w" ],
	"U⁰": [ [ [ 1, 1, 0 ], [ 1, 0, 1 ], [ 0, -1, 1 ], [ -1, -1, 0 ], [ -1, 0, -1 ], [ 0, 1, -1 ] ], "u" ],
} as const satisfies Readonly<Record<string, readonly [ rogi: readonly Wektor3[], rodzina: RodzinaEmoji ]>>;

export type NazwaScianki = keyof typeof SCIANKI_SZESCIANU;

/** Nazwy ścianek w kolejności z pliku źródłowego. */
export const NAZWY_SCIANEK = Object.keys( SCIANKI_SZESCIANU ) as NazwaScianki[];
