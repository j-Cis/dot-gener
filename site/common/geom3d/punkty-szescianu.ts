// @project-metadata
// Path: site/common/geom3d/punkty-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaOsi } from "@/site/common/geom3d/osie.ts";
import type { Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Rodzina punktu: środek („0”), oś z puli (osie.ts) albo oś wierzchołkowa przy osi układu (odcienie „tz” … „wx” z tabeli
 * ściany.html; teraz żaden punkt ich nie używa). Od rodziny zależy kolor punktu — jak emoji w drafts/ŹRÓDŁO_NAZW.ts.
 */
export type RodzinaPunktu = "0" | NazwaOsi | `${"t" | "u" | "v" | "w"}${"x" | "y" | "z"}`;

/**
 * Nazwane punkty sześcianu o wierzchołkach (±1, ±1, ±1) — według pierwszej tabeli z ściany.html, z nowymi literami
 * środków krawędzi (pI … pQ, jak w osie.ts: pA⁺ to środek krawędzi równoległej do osi układu w kolorze punktu):
 * nazwa → [współrzędne, rodzina, druga nazwa]. Druga nazwa stoi przy punktach, które w tabeli mają dwie nazwy
 * (np. pTᶻ⁰ = pP⁺′); pozostałe mają null.
 *
 * Punkty ᶻ, ʸ, ˣ — nazwy z drafts/ŹRÓDŁO_NAZW.ts:
 * - pTᵃ⁰, pUᵃ⁰, pVᵃ⁰, pWᵃ⁰ — środki krawędzi ośmiościanu, na ścianie T⁺, U⁺, V⁺, W⁺; ᵃ to oś, na której punkt ma 0
 *   (np. pTᶻ⁰ = (1/2, 1/2, 0), w połowie drogi od p0 do pP⁺); kolor ściany ośmiościanu;
 * - pFᵃ±, pHᵃ±, pLᵃ±, pSᵃ± — środki krawędzi faz przy wierzchołkach pE±, pG±, pK±, pR±; ᵃ to oś ścianki sześcianu, na
 *   której leży krawędź, a znak to znak fazy (np. pSᶻ⁺ = (1/2, −1/2, −1), w połowie drogi od pR⁺ do pZ⁻); kolor osi ᵃ.
 */
export const PUNKTY_SZESCIANU = {
	p0: [ [ 0, 0, 0 ], "0", null ],
	"pZ⁺": [ [ 0, 0, 1 ], "z", null ],
	"pY⁺": [ [ 0, 1, 0 ], "y", null ],
	"pX⁺": [ [ 1, 0, 0 ], "x", null ],
	"pR⁺": [ [ 1, -1, -1 ], "w", null ],
	"pK⁺": [ [ -1, -1, 1 ], "v", null ],
	"pG⁺": [ [ -1, 1, -1 ], "u", null ],
	"pE⁺": [ [ 1, 1, 1 ], "t", null ],
	"pZ⁻": [ [ 0, 0, -1 ], "z", null ],
	"pY⁻": [ [ 0, -1, 0 ], "y", null ],
	"pX⁻": [ [ -1, 0, 0 ], "x", null ],
	"pR⁻": [ [ -1, 1, 1 ], "w", null ],
	"pK⁻": [ [ 1, 1, -1 ], "v", null ],
	"pG⁻": [ [ 1, -1, 1 ], "u", null ],
	"pE⁻": [ [ -1, -1, -1 ], "t", null ],
	"pW⁺": [ [ 1 / 3, -1 / 3, -1 / 3 ], "w", null ],
	"pV⁺": [ [ -1 / 3, -1 / 3, 1 / 3 ], "v", null ],
	"pU⁺": [ [ -1 / 3, 1 / 3, -1 / 3 ], "u", null ],
	"pT⁺": [ [ 1 / 3, 1 / 3, 1 / 3 ], "t", null ],
	"pW⁻": [ [ -1 / 3, 1 / 3, 1 / 3 ], "w", null ],
	"pV⁻": [ [ 1 / 3, 1 / 3, -1 / 3 ], "v", null ],
	"pU⁻": [ [ 1 / 3, -1 / 3, 1 / 3 ], "u", null ],
	"pT⁻": [ [ -1 / 3, -1 / 3, -1 / 3 ], "t", null ],
	"pS⁺": [ [ 2 / 3, -2 / 3, -2 / 3 ], "w", null ],
	"pL⁺": [ [ -2 / 3, -2 / 3, 2 / 3 ], "v", null ],
	"pH⁺": [ [ -2 / 3, 2 / 3, -2 / 3 ], "u", null ],
	"pF⁺": [ [ 2 / 3, 2 / 3, 2 / 3 ], "t", null ],
	"pS⁻": [ [ -2 / 3, 2 / 3, 2 / 3 ], "w", null ],
	"pL⁻": [ [ 2 / 3, 2 / 3, -2 / 3 ], "v", null ],
	"pH⁻": [ [ 2 / 3, -2 / 3, 2 / 3 ], "u", null ],
	"pF⁻": [ [ -2 / 3, -2 / 3, -2 / 3 ], "t", null ],
	"pP⁺": [ [ 1, 1, 0 ], "p", null ],
	"pM⁺": [ [ -1, 0, 1 ], "m", null ],
	"pI⁺": [ [ 0, 1, 1 ], "i", null ],
	"pQ⁺": [ [ -1, 1, 0 ], "q", null ],
	"pN⁺": [ [ 1, 0, 1 ], "n", null ],
	"pJ⁺": [ [ 0, 1, -1 ], "j", null ],
	"pP⁻": [ [ -1, -1, 0 ], "p", null ],
	"pM⁻": [ [ 1, 0, -1 ], "m", null ],
	"pI⁻": [ [ 0, -1, -1 ], "i", null ],
	"pQ⁻": [ [ 1, -1, 0 ], "q", null ],
	"pN⁻": [ [ -1, 0, -1 ], "n", null ],
	"pJ⁻": [ [ 0, -1, 1 ], "j", null ],
	"pWˣ⁰": [ [ 0, -1 / 2, -1 / 2 ], "w", "pI⁻′" ],
	"pWʸ⁰": [ [ 1 / 2, 0, -1 / 2 ], "w", "pM⁻′" ],
	"pWᶻ⁰": [ [ 1 / 2, -1 / 2, 0 ], "w", "pQ⁻′" ],
	"pVˣ⁰": [ [ 0, -1 / 2, 1 / 2 ], "v", "pJ⁻′" ],
	"pVʸ⁰": [ [ -1 / 2, 0, 1 / 2 ], "v", "pM⁺′" ],
	"pVᶻ⁰": [ [ -1 / 2, -1 / 2, 0 ], "v", "pP⁻′" ],
	"pUˣ⁰": [ [ 0, 1 / 2, -1 / 2 ], "u", "pJ⁺′" ],
	"pUʸ⁰": [ [ -1 / 2, 0, -1 / 2 ], "u", "pN⁻′" ],
	"pUᶻ⁰": [ [ -1 / 2, 1 / 2, 0 ], "u", "pQ⁺′" ],
	"pTˣ⁰": [ [ 0, 1 / 2, 1 / 2 ], "t", "pI⁺′" ],
	"pTʸ⁰": [ [ 1 / 2, 0, 1 / 2 ], "t", "pN⁺′" ],
	"pTᶻ⁰": [ [ 1 / 2, 1 / 2, 0 ], "t", "pP⁺′" ],
	"pSᶻ⁺": [ [ 1 / 2, -1 / 2, -1 ], "z", null ],
	"pSʸ⁺": [ [ 1 / 2, -1, -1 / 2 ], "y", null ],
	"pSˣ⁺": [ [ 1, -1 / 2, -1 / 2 ], "x", null ],
	"pSᶻ⁻": [ [ -1 / 2, 1 / 2, 1 ], "z", null ],
	"pSʸ⁻": [ [ -1 / 2, 1, 1 / 2 ], "y", null ],
	"pSˣ⁻": [ [ -1, 1 / 2, 1 / 2 ], "x", null ],
	"pLᶻ⁺": [ [ -1 / 2, -1 / 2, 1 ], "z", null ],
	"pLʸ⁺": [ [ -1 / 2, -1, 1 / 2 ], "y", null ],
	"pLˣ⁺": [ [ -1, -1 / 2, 1 / 2 ], "x", null ],
	"pLᶻ⁻": [ [ 1 / 2, 1 / 2, -1 ], "z", null ],
	"pLʸ⁻": [ [ 1 / 2, 1, -1 / 2 ], "y", null ],
	"pLˣ⁻": [ [ 1, 1 / 2, -1 / 2 ], "x", null ],
	"pHᶻ⁺": [ [ -1 / 2, 1 / 2, -1 ], "z", null ],
	"pHʸ⁺": [ [ -1 / 2, 1, -1 / 2 ], "y", null ],
	"pHˣ⁺": [ [ -1, 1 / 2, -1 / 2 ], "x", null ],
	"pHᶻ⁻": [ [ 1 / 2, -1 / 2, 1 ], "z", null ],
	"pHʸ⁻": [ [ 1 / 2, -1, 1 / 2 ], "y", null ],
	"pHˣ⁻": [ [ 1, -1 / 2, 1 / 2 ], "x", null ],
	"pFᶻ⁺": [ [ 1 / 2, 1 / 2, 1 ], "z", null ],
	"pFʸ⁺": [ [ 1 / 2, 1, 1 / 2 ], "y", null ],
	"pFˣ⁺": [ [ 1, 1 / 2, 1 / 2 ], "x", null ],
	"pFᶻ⁻": [ [ -1 / 2, -1 / 2, -1 ], "z", null ],
	"pFʸ⁻": [ [ -1 / 2, -1, -1 / 2 ], "y", null ],
	"pFˣ⁻": [ [ -1, -1 / 2, -1 / 2 ], "x", null ],
} as const satisfies Readonly<Record<string, readonly [ wspolrzedne: Wektor3, rodzina: RodzinaPunktu, drugaNazwa: string | null ]>>;

export type NazwaPunktu = keyof typeof PUNKTY_SZESCIANU;

/** Nazwy punktów w kolejności tabeli. */
export const NAZWY_PUNKTOW = Object.keys( PUNKTY_SZESCIANU ) as NazwaPunktu[];
