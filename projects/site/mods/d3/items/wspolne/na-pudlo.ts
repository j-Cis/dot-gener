// @project-metadata
// Path: code/elementy-3d/wspolne/na-pudlo.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Dziedzina, Przedzial } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Punkty, odcinki i ścianki z projects/GRID3D/ŹRÓDŁO_NAZW.html opisują sześcian (±1, ±1, ±1); na scenie tym sześcianem jest
 * pudło kanwy — tak jak dla kresek-cięć i ośmiościanu (obiekty-dziedziny.ts) — więc np. pX⁺ leży w środku ściany
 * pudła, a pT″⁺ w jego wierzchołku.
 */

/** Współrzędna sześcianu (−1 … 1) na przedziale osi: −1 → początek, 0 → środek, 1 → koniec. */
const naPrzedzial = ( v: number, [ a, b ]: Przedzial ): number => ( a + b ) / 2 + v * ( b - a ) / 2;

/** Punkt sześcianu na pudle kanwy. */
export const naPudlo = ( [ x, y, z ]: Wektor3, [ dx, dy, dz ]: Dziedzina ): Wektor3 => [ naPrzedzial( x, dx ), naPrzedzial( y, dy ), naPrzedzial( z, dz ) ];
