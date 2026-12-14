// @project-metadata
// Path: site/client/elementy-3d/odcinki/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaOdcinka } from "@/site/common/geom3d/odcinki-szescianu.ts";
import type { GrupaZnacznikow } from "@/site/client/elementy-3d/wspolne/MenuZnacznikow.tsx";

/**
 * Grupy menu odcinków — części z drafts/ŹRÓDŁO_NAZW.ts.txt, w kolejności z tego pliku. Każdy odcinek jest w dokładnie
 * jednej grupie.
 */
export const GRUPY_ODCINKOW: readonly GrupaZnacznikow<NazwaOdcinka>[] = [
	[ "Osie układu i przekątne sześcianu", [ "z", "y", "x", "w", "v", "u", "t" ] ],
	[ "Osie przez środki krawędzi faz i sześcianu", [ "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "p", "q", "r", "s" ] ],
	[ "Krawędzie sześcianu", [ "zw hex", "zv hex", "zu hex", "zt hex", "yw hex", "yv hex", "yu hex", "yt hex", "xw hex", "xv hex", "xu hex", "xt hex" ] ],
	[ "Środkowe linie ścian sześcianu", [ "zy⁺", "zy⁻", "zx⁺", "zx⁻", "yz⁺", "yz⁻", "yx⁺", "yx⁻", "xz⁺", "xz⁻", "xy⁺", "xy⁻" ] ],
	[ "Przekątne ścian sześcianu", [ "wz⁻", "vz⁻", "uz⁺", "tz⁺", "wy⁻", "vy⁺", "uy⁻", "ty⁺", "wx⁻", "vx⁻", "ux⁺", "tx⁺" ] ],
	[ "Krawędzie ośmiościanu", [
		"wzy⁻⁺⁺ oct",
		"vzy⁺⁺⁻ oct",
		"vzy⁻⁻⁺ oct",
		"wzy⁺⁻⁻ oct",
		"tyx⁺⁺⁺ oct",
		"wyx⁻⁺⁻ oct",
		"uyx⁻⁻⁺ oct",
		"vyx⁺⁻⁻ oct",
		"uxz⁻⁺⁺ oct",
		"wxz⁻⁻⁺ oct",
		"wxz⁺⁺⁻ oct",
		"uxz⁺⁻⁻ oct",
	] ],
	[ "Krawędzie faz", [
		"tz⁺⁺ ffh",
		"tx⁺⁺ ffh",
		"ty⁺⁺ ffh",
		"tz⁻⁻ ffh",
		"tx⁻⁻ ffh",
		"ty⁻⁻ ffh",
		"uz⁺⁻ ffh",
		"ux⁺⁻ ffh",
		"uy⁺⁺ ffh",
		"uz⁻⁺ ffh",
		"ux⁻⁺ ffh",
		"uy⁻⁻ ffh",
		"vz⁺⁺ ffh",
		"vx⁺⁻ ffh",
		"vy⁺⁻ ffh",
		"vz⁻⁻ ffh",
		"vx⁻⁺ ffh",
		"vy⁻⁺ ffh",
		"wz⁺⁻ ffh",
		"wx⁺⁺ ffh",
		"wy⁺⁻ ffh",
		"wz⁻⁺ ffh",
		"wx⁻⁻ ffh",
		"wy⁻⁺ ffh",
	] ],
];

/** Promień belki wytłuszczonego odcinka w jednostkach osi (krawędzie brył mają 0.015). */
export const PROMIEN_ODCINKA = 0.03;

/** Gdzie na odcinku stoi jego nazwa: ułamek drogi od początku do końca (nie 1/2, 1/3, 2/3 — tam bywają punkty). */
export const NAZWA_NA_ODCINKU = 0.75;
