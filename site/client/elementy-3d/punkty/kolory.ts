// @project-metadata
// Path: site/client/elementy-3d/punkty/kolory.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { RodzinaPunktu } from "@/site/common/geom3d/punkty-szescianu.ts";

/**
 * Kolory punktów według rodziny — z tabeli ściany.html: [kolor punktu (tło znacznika), kolor tekstu na znaczniku].
 * Rodziny ᶻ, ʸ, ˣ mają odcienie koloru osi wierzchołkowej: ciemniejszy przy z, średni przy y, jaśniejszy przy x.
 */
export const KOLORY_PUNKTOW: { readonly [R in RodzinaPunktu]: readonly [ kolor: string, tekst: string ] } = {
	"0": [ "#000000", "#ffffff" ],
	x: [ "#c4433f", "#000000" ],
	y: [ "#388c46", "#000000" ],
	z: [ "#2d70b3", "#000000" ],
	t: [ "#9900cc", "#000000" ],
	u: [ "#cc5500", "#000000" ],
	v: [ "#888800", "#000000" ],
	w: [ "#008888", "#000000" ],
	i: [ "#e07b77", "#000000" ],
	j: [ "#962f2b", "#000000" ],
	m: [ "#6bb876", "#000000" ],
	n: [ "#25693a", "#000000" ],
	p: [ "#6aa1d8", "#000000" ],
	q: [ "#1d4f85", "#000000" ],
	tx: [ "#c348f9", "#000000" ],
	ty: [ "#7900a3", "#ffffff" ],
	tz: [ "#570176", "#ffffff" ],
	ux: [ "#fa7e3f", "#000000" ],
	uy: [ "#a74503", "#ffffff" ],
	uz: [ "#813300", "#ffffff" ],
	vx: [ "#afb142", "#000000" ],
	vy: [ "#707002", "#ffffff" ],
	vz: [ "#555502", "#ffffff" ],
	wx: [ "#45b0b0", "#000000" ],
	wy: [ "#016e6e", "#ffffff" ],
	wz: [ "#035252", "#ffffff" ],
};
