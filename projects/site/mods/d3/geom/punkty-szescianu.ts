// @project-metadata
// Path: code/geom3d/punkty-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaOsi } from "@/projects/site/mods/d3/geom/osie.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Rodzina punktu: środek („0”), oś z puli (osie.ts) albo oś wierzchołkowa przy osi układu (odcienie „tz” … „wx” z tabeli
 * ściany.html; teraz żaden punkt ich nie używa). Od rodziny zależy kolor punktu (punkty/kolory.ts) — jak emoji przy
 * nazwie w projects/GRID3D/ŹRÓDŁO_NAZW.html; środki krawędzi sześcianu mają jaśniejszy albo ciemniejszy odcień swojego koloru.
 */
export type RodzinaPunktu = "0" | NazwaOsi | `${"t" | "u" | "v" | "w"}${"x" | "y" | "z"}`;

/**
 * Nazwane punkty sześcianu o wierzchołkach (±1, ±1, ±1): nazwa → [współrzędne, rodzina]. Nazwy, współrzędne i kolejność
 * z projects/GRID3D/ŹRÓDŁO_NAZW.html (λ = 1):
 * - p0 — środek; pX±, pY±, pZ± — wierzchołki ośmiościanu (środki ścian sześcianu);
 * - pT″±, pU″±, pV″±, pW″± — wierzchołki sześcianu (końce osi t, u, v, w);
 * - pE±, pF± (🔴), pK±, pL± (🟢), pR±, pS± (🔵) — środki krawędzi sześcianu, np. pE⁺ = (0, 1, 1);
 * - pT±, pU±, pV±, pW± — środki ścian ośmiościanu (1/3 drogi od p0 do wierzchołka sześcianu);
 * - pT′±, pU′±, pV′±, pW′± — środki ścian faz (2/3 drogi);
 * - pTᵃ⁰ … pWᵃ⁰ — środki krawędzi ośmiościanu: litera — ściana ⁺ ośmiościanu, ᵃ — oś, na której punkt ma 0;
 * - pA … pD (🔴), pG … pJ (🟢), pM … pQ (🔵) — środki krawędzi faz: litera — oś przez punkt i p0, znak — jej koniec,
 *   np. pN⁺ = (1/2, −1/2, −1), w połowie drogi od pU″⁺ do pZ⁻.
 */
export const PUNKTY_SZESCIANU = {
	p0: [ [ 0, 0, 0 ], "0" ],
	"pZ⁺": [ [ 0, 0, 1 ], "z" ],
	"pZ⁻": [ [ 0, 0, -1 ], "z" ],
	"pY⁺": [ [ 0, 1, 0 ], "y" ],
	"pY⁻": [ [ 0, -1, 0 ], "y" ],
	"pX⁺": [ [ 1, 0, 0 ], "x" ],
	"pX⁻": [ [ -1, 0, 0 ], "x" ],
	"pU″⁺": [ [ 1, -1, -1 ], "u" ],
	"pU″⁻": [ [ -1, 1, 1 ], "u" ],
	"pW″⁺": [ [ -1, -1, 1 ], "w" ],
	"pW″⁻": [ [ 1, 1, -1 ], "w" ],
	"pV″⁺": [ [ -1, 1, -1 ], "v" ],
	"pV″⁻": [ [ 1, -1, 1 ], "v" ],
	"pT″⁺": [ [ 1, 1, 1 ], "t" ],
	"pT″⁻": [ [ -1, -1, -1 ], "t" ],
	"pE⁺": [ [ 0, 1, 1 ], "e" ],
	"pE⁻": [ [ 0, -1, -1 ], "e" ],
	"pF⁺": [ [ 0, 1, -1 ], "f" ],
	"pF⁻": [ [ 0, -1, 1 ], "f" ],
	"pK⁺": [ [ 1, 0, 1 ], "k" ],
	"pK⁻": [ [ -1, 0, -1 ], "k" ],
	"pL⁺": [ [ -1, 0, 1 ], "l" ],
	"pL⁻": [ [ 1, 0, -1 ], "l" ],
	"pR⁺": [ [ 1, 1, 0 ], "r" ],
	"pR⁻": [ [ -1, -1, 0 ], "r" ],
	"pS⁺": [ [ 1, -1, 0 ], "s" ],
	"pS⁻": [ [ -1, 1, 0 ], "s" ],
	"pU⁺": [ [ 1 / 3, -1 / 3, -1 / 3 ], "u" ],
	"pU⁻": [ [ -1 / 3, 1 / 3, 1 / 3 ], "u" ],
	"pU′⁺": [ [ 2 / 3, -2 / 3, -2 / 3 ], "u" ],
	"pU′⁻": [ [ -2 / 3, 2 / 3, 2 / 3 ], "u" ],
	"pW⁺": [ [ -1 / 3, -1 / 3, 1 / 3 ], "w" ],
	"pW⁻": [ [ 1 / 3, 1 / 3, -1 / 3 ], "w" ],
	"pW′⁺": [ [ -2 / 3, -2 / 3, 2 / 3 ], "w" ],
	"pW′⁻": [ [ 2 / 3, 2 / 3, -2 / 3 ], "w" ],
	"pV⁺": [ [ -1 / 3, 1 / 3, -1 / 3 ], "v" ],
	"pV⁻": [ [ 1 / 3, -1 / 3, 1 / 3 ], "v" ],
	"pV′⁺": [ [ -2 / 3, 2 / 3, -2 / 3 ], "v" ],
	"pV′⁻": [ [ 2 / 3, -2 / 3, 2 / 3 ], "v" ],
	"pT⁺": [ [ 1 / 3, 1 / 3, 1 / 3 ], "t" ],
	"pT⁻": [ [ -1 / 3, -1 / 3, -1 / 3 ], "t" ],
	"pT′⁺": [ [ 2 / 3, 2 / 3, 2 / 3 ], "t" ],
	"pT′⁻": [ [ -2 / 3, -2 / 3, -2 / 3 ], "t" ],
	"pUˣ⁰": [ [ 0, -1 / 2, -1 / 2 ], "u" ],
	"pUʸ⁰": [ [ 1 / 2, 0, -1 / 2 ], "u" ],
	"pUᶻ⁰": [ [ 1 / 2, -1 / 2, 0 ], "u" ],
	"pWˣ⁰": [ [ 0, -1 / 2, 1 / 2 ], "w" ],
	"pWʸ⁰": [ [ -1 / 2, 0, 1 / 2 ], "w" ],
	"pWᶻ⁰": [ [ -1 / 2, -1 / 2, 0 ], "w" ],
	"pVˣ⁰": [ [ 0, 1 / 2, -1 / 2 ], "v" ],
	"pVʸ⁰": [ [ -1 / 2, 0, -1 / 2 ], "v" ],
	"pVᶻ⁰": [ [ -1 / 2, 1 / 2, 0 ], "v" ],
	"pTˣ⁰": [ [ 0, 1 / 2, 1 / 2 ], "t" ],
	"pTʸ⁰": [ [ 1 / 2, 0, 1 / 2 ], "t" ],
	"pTᶻ⁰": [ [ 1 / 2, 1 / 2, 0 ], "t" ],
	"pN⁺": [ [ 1 / 2, -1 / 2, -1 ], "z" ],
	"pH⁺": [ [ 1 / 2, -1, -1 / 2 ], "y" ],
	"pB⁺": [ [ 1, -1 / 2, -1 / 2 ], "x" ],
	"pN⁻": [ [ -1 / 2, 1 / 2, 1 ], "z" ],
	"pH⁻": [ [ -1 / 2, 1, 1 / 2 ], "y" ],
	"pB⁻": [ [ -1, 1 / 2, 1 / 2 ], "x" ],
	"pQ⁺": [ [ -1 / 2, -1 / 2, 1 ], "z" ],
	"pJ⁺": [ [ -1 / 2, -1, 1 / 2 ], "y" ],
	"pD⁺": [ [ -1, -1 / 2, 1 / 2 ], "x" ],
	"pQ⁻": [ [ 1 / 2, 1 / 2, -1 ], "z" ],
	"pJ⁻": [ [ 1 / 2, 1, -1 / 2 ], "y" ],
	"pD⁻": [ [ 1, 1 / 2, -1 / 2 ], "x" ],
	"pP⁺": [ [ -1 / 2, 1 / 2, -1 ], "z" ],
	"pI⁺": [ [ -1 / 2, 1, -1 / 2 ], "y" ],
	"pC⁺": [ [ -1, 1 / 2, -1 / 2 ], "x" ],
	"pP⁻": [ [ 1 / 2, -1 / 2, 1 ], "z" ],
	"pI⁻": [ [ 1 / 2, -1, 1 / 2 ], "y" ],
	"pC⁻": [ [ 1, -1 / 2, 1 / 2 ], "x" ],
	"pM⁺": [ [ 1 / 2, 1 / 2, 1 ], "z" ],
	"pG⁺": [ [ 1 / 2, 1, 1 / 2 ], "y" ],
	"pA⁺": [ [ 1, 1 / 2, 1 / 2 ], "x" ],
	"pM⁻": [ [ -1 / 2, -1 / 2, -1 ], "z" ],
	"pG⁻": [ [ -1 / 2, -1, -1 / 2 ], "y" ],
	"pA⁻": [ [ -1, -1 / 2, -1 / 2 ], "x" ],
} as const satisfies Readonly<Record<string, readonly [ wspolrzedne: Wektor3, rodzina: RodzinaPunktu ]>>;

export type NazwaPunktu = keyof typeof PUNKTY_SZESCIANU;

/** Nazwy punktów w kolejności z pliku źródłowego (p0 pierwszy). */
export const NAZWY_PUNKTOW = Object.keys( PUNKTY_SZESCIANU ) as NazwaPunktu[];
