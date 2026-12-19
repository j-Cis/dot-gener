// @project-metadata
// Path: code/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { RodzinaPunktu } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";

/**
 * Kolory punktów według rodziny: [kolor punktu (tło znacznika), kolor tekstu na znaczniku]. Rodziny tz … wx to
 * odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x (teraz żaden punkt ich nie
 * używa — punkty ᶻ, ʸ, ˣ mają kolory z emoji w projects/GRID3D/ŹRÓDŁO_NAZW.html).
 *
 * Kolory z tabeli ściany.html; u, v, w (i ich odcienie) dopasowane do emoji z oznaczeń: ⬜ biały, 🟫 brązowy,
 * 🟨 żółty. Ich odcienie mają te same proporcje jasności co odcienie t w tabeli (z = 0.58·L, y = 0.80·L, x = L + 0.23),
 * a tekst — czarny albo biały, zależnie od tego, który ma większy kontrast z tłem.
 */
export const KOLORY_PUNKTOW: { readonly [R in RodzinaPunktu]: readonly [ kolor: string, tekst: string ] } = {
	"0": [ "#000000", "#ffffff" ],
	x: [ "#c4433f", "#000000" ],
	y: [ "#388c46", "#000000" ],
	z: [ "#2d70b3", "#000000" ],
	t: [ "#9900cc", "#000000" ],
	u: [ "#dedede", "#000000" ],
	v: [ "#9b5e3b", "#ffffff" ],
	w: [ "#e0b329", "#000000" ],
	e: [ "#e07b77", "#000000" ],
	f: [ "#962f2b", "#000000" ],
	k: [ "#6bb876", "#000000" ],
	l: [ "#25693a", "#000000" ],
	r: [ "#6aa1d8", "#000000" ],
	s: [ "#1d4f85", "#000000" ],
	tx: [ "#c348f9", "#000000" ],
	ty: [ "#7900a3", "#ffffff" ],
	tz: [ "#570176", "#ffffff" ],
	ux: [ "#ffffff", "#000000" ],
	uy: [ "#b1b1b1", "#000000" ],
	uz: [ "#818181", "#000000" ],
	vx: [ "#ce9b7d", "#000000" ],
	vy: [ "#7c4b2f", "#ffffff" ],
	vz: [ "#5b3722", "#ffffff" ],
	wx: [ "#efd78f", "#000000" ],
	wy: [ "#b9921a", "#000000" ],
	wz: [ "#876a13", "#ffffff" ],
};
