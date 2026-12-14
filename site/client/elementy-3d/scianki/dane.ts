// @project-metadata
// Path: site/client/elementy-3d/scianki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaScianki } from "@/site/common/geom3d/scianki-szescianu.ts";
import type { GrupaZnacznikow } from "@/site/client/elementy-3d/wspolne/MenuZnacznikow.tsx";

/**
 * Grupy menu ścianek — części z drafts/ŹRÓDŁO_NAZW.ts.txt, w kolejności z tego pliku. Każda ścianka jest w dokładnie
 * jednej grupie.
 */
export const GRUPY_SCIANEK: readonly GrupaZnacznikow<NazwaScianki>[] = [
	[ "Ścianki sześcianu", [ "fh1 Z⁺ hex", "fh2 Z⁻ hex", "fh3 Y⁺ hex", "fh4 Y⁻ hex", "fh5 X⁺ hex", "fh6 X⁻ hex" ] ],
	[ "Ścianki ośmiościanu", [ "fo1 T⁺ oct", "fo2 T⁻ oct", "fo3 U⁺ oct", "fo4 U⁻ oct", "fo5 V⁺ oct", "fo6 V⁻ oct", "fo7 W⁺ oct", "fo8 W⁻ oct" ] ],
	[ "Fazy (ścięte rogi sześcianu)", [ "ffh1 T′⁺ faz", "ffh2 T′⁻ faz", "ffh3 U′⁺ faz", "ffh4 U′⁻ faz", "ffh5 V′⁺ faz", "ffh6 V′⁻ faz", "ffh7 W′⁺ faz", "ffh8 W′⁻ faz" ] ],
	[ "Symetralne", [ "fhZ Z⁰ hex", "fhY Y⁰ hex", "fhX X⁰ hex", "foT T⁰ oct", "foU U⁰ oct", "foV V⁰ oct", "foW W⁰ oct" ] ],
];

/** Krycie półprzezroczystego tła ścianki: 0 — niewidoczne, 1 — pełne. */
export const KRYCIE_SCIANKI = 0.25;

/** Promień belki wytłuszczonej krawędzi ścianki w jednostkach osi (krawędzie brył mają 0.015). */
export const PROMIEN_KRAWEDZI = 0.025;
