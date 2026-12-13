// @project-metadata
// Path: site/common/geom3d/punkty-szescianu.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaOsi } from "@/site/common/geom3d/osie.ts";
import type { Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Rodzina punktu: środek („0”), oś z puli (osie.ts) albo oś wierzchołkowa przy osi układu (np. „tz” dla pTᶻ⁺, pTᶻ⁰,
 * pTᶻ⁻). Od rodziny zależy kolor punktu (ściany.html).
 */
export type RodzinaPunktu = "0" | NazwaOsi | `${"t" | "u" | "v" | "w"}${"x" | "y" | "z"}`;

/**
 * Nazwane punkty sześcianu o wierzchołkach (±1, ±1, ±1) — według pierwszej tabeli z ściany.html, z nowymi literami
 * środków krawędzi (pI … pQ, jak w osie.ts: pA⁺ to środek krawędzi równoległej do osi układu w kolorze punktu):
 * nazwa → [współrzędne, rodzina, druga nazwa]. Druga nazwa stoi przy punktach, które w tabeli mają dwie nazwy
 * (np. pTᶻ⁰ = pP⁺′); pozostałe mają null.
 *
 * Reguła dla punktów ᶻ, ʸ, ˣ (sprawdzona na całej tabeli): pAᶻ⁺ = (A⁺ₓ/2, A⁺ᵧ/2, 1), pAᶻ⁰ = (A⁺ₓ/2, A⁺ᵧ/2, 0),
 * pAᶻ⁻ = −pAᶻ⁺, gdzie A⁺ to wierzchołek na końcu „+” osi a: pE⁺ dla pTᶻ, pG⁺ dla pUᶻ, pK⁺ dla pVᶻ, pR⁺ dla pWᶻ;
 * tak samo dla ʸ i ˣ.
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
	"pWᶻ⁺": [ [ 1 / 2, -1 / 2, 1 ], "wz", null ],
	"pVᶻ⁺": [ [ -1 / 2, -1 / 2, 1 ], "vz", null ],
	"pUᶻ⁺": [ [ -1 / 2, 1 / 2, 1 ], "uz", null ],
	"pTᶻ⁺": [ [ 1 / 2, 1 / 2, 1 ], "tz", null ],
	"pWᶻ⁰": [ [ 1 / 2, -1 / 2, 0 ], "wz", "pQ⁻′" ],
	"pVᶻ⁰": [ [ -1 / 2, -1 / 2, 0 ], "vz", "pP⁻′" ],
	"pUᶻ⁰": [ [ -1 / 2, 1 / 2, 0 ], "uz", "pQ⁺′" ],
	"pTᶻ⁰": [ [ 1 / 2, 1 / 2, 0 ], "tz", "pP⁺′" ],
	"pWᶻ⁻": [ [ -1 / 2, 1 / 2, -1 ], "wz", null ],
	"pVᶻ⁻": [ [ 1 / 2, 1 / 2, -1 ], "vz", null ],
	"pUᶻ⁻": [ [ 1 / 2, -1 / 2, -1 ], "uz", null ],
	"pTᶻ⁻": [ [ -1 / 2, -1 / 2, -1 ], "tz", null ],
	"pWʸ⁺": [ [ 1 / 2, 1, -1 / 2 ], "wy", null ],
	"pVʸ⁺": [ [ -1 / 2, 1, 1 / 2 ], "vy", null ],
	"pUʸ⁺": [ [ -1 / 2, 1, -1 / 2 ], "uy", null ],
	"pTʸ⁺": [ [ 1 / 2, 1, 1 / 2 ], "ty", null ],
	"pWʸ⁰": [ [ 1 / 2, 0, -1 / 2 ], "wy", "pM⁻′" ],
	"pVʸ⁰": [ [ -1 / 2, 0, 1 / 2 ], "vy", "pM⁺′" ],
	"pUʸ⁰": [ [ -1 / 2, 0, -1 / 2 ], "uy", "pN⁻′" ],
	"pTʸ⁰": [ [ 1 / 2, 0, 1 / 2 ], "ty", "pN⁺′" ],
	"pWʸ⁻": [ [ -1 / 2, -1, 1 / 2 ], "wy", null ],
	"pVʸ⁻": [ [ 1 / 2, -1, -1 / 2 ], "vy", null ],
	"pUʸ⁻": [ [ 1 / 2, -1, 1 / 2 ], "uy", null ],
	"pTʸ⁻": [ [ -1 / 2, -1, -1 / 2 ], "ty", null ],
	"pWˣ⁺": [ [ 1, -1 / 2, -1 / 2 ], "wx", null ],
	"pVˣ⁺": [ [ 1, -1 / 2, 1 / 2 ], "vx", null ],
	"pUˣ⁺": [ [ 1, 1 / 2, -1 / 2 ], "ux", null ],
	"pTˣ⁺": [ [ 1, 1 / 2, 1 / 2 ], "tx", null ],
	"pWˣ⁰": [ [ 0, -1 / 2, -1 / 2 ], "wx", "pI⁻′" ],
	"pVˣ⁰": [ [ 0, -1 / 2, 1 / 2 ], "vx", "pJ⁻′" ],
	"pUˣ⁰": [ [ 0, 1 / 2, -1 / 2 ], "ux", "pJ⁺′" ],
	"pTˣ⁰": [ [ 0, 1 / 2, 1 / 2 ], "tx", "pI⁺′" ],
	"pWˣ⁻": [ [ -1, 1 / 2, 1 / 2 ], "wx", null ],
	"pVˣ⁻": [ [ -1, 1 / 2, -1 / 2 ], "vx", null ],
	"pUˣ⁻": [ [ -1, -1 / 2, 1 / 2 ], "ux", null ],
	"pTˣ⁻": [ [ -1, -1 / 2, -1 / 2 ], "tx", null ],
} as const satisfies Readonly<Record<string, readonly [ wspolrzedne: Wektor3, rodzina: RodzinaPunktu, drugaNazwa: string | null ]>>;

export type NazwaPunktu = keyof typeof PUNKTY_SZESCIANU;

/** Nazwy punktów w kolejności tabeli. */
export const NAZWY_PUNKTOW = Object.keys( PUNKTY_SZESCIANU ) as NazwaPunktu[];
