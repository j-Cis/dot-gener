// @project-metadata
// Path: code/elementy-3d/scianki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaScianki } from "@/projects/site/mods/d3/geom/scianki-szescianu.ts";
import type { GrupaZnacznikow } from "@/projects/site/mods/d3/items/wspolne/MenuZnacznikow.tsx";

/**
 * Grupy menu ścianek — części z projects/GRID3D/ŹRÓDŁO_NAZW.html, w kolejności z tego pliku. Każda ścianka jest w dokładnie
 * jednej grupie.
 */
export const GRUPY_SCIANEK: readonly GrupaZnacznikow<NazwaScianki>[] = [
	[ "Ścianki sześcianu", [ "Z⁺", "Z⁻", "Y⁺", "Y⁻", "X⁺", "X⁻" ] ],
	[ "Ścianki ośmiościanu", [ "T⁺", "T⁻", "V⁺", "V⁻", "W⁺", "W⁻", "U⁺", "U⁻" ] ],
	[ "Fazy (ścięte rogi sześcianu)", [ "T′⁺", "T′⁻", "V′⁺", "V′⁻", "W′⁺", "W′⁻", "U′⁺", "U′⁻" ] ],
	[ "Symetralne", [ "Z⁰", "Y⁰", "X⁰", "T⁰", "V⁰", "W⁰", "U⁰" ] ],
];

/** Krycie półprzezroczystego tła ścianki: 0 — niewidoczne, 1 — pełne. */
export const KRYCIE_SCIANKI = 0.25;

/** Promień belki wytłuszczonej krawędzi ścianki w jednostkach osi (krawędzie brył mają 0.015). */
export const PROMIEN_KRAWEDZI = 0.025;
