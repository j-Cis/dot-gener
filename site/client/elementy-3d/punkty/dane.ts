// @project-metadata
// Path: site/client/elementy-3d/punkty/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { NazwaPunktu } from "@/site/common/geom3d/punkty-szescianu.ts";

/** Grupa w menu punktów: [tytuł, punkty po kolei]. */
export type GrupaPunktow = readonly [ tytul: string, punkty: readonly NazwaPunktu[] ];

/** Grupy menu — jak kolumny i wiersze pierwszej tabeli z ściany.html. Każdy punkt jest w dokładnie jednej grupie. */
export const GRUPY_PUNKTOW: readonly GrupaPunktow[] = [
	[ "Środek", [ "p0" ] ],
	[ "Wierzchołki ośmiościanu (środki ścian sześcianu)", [ "pZ⁺", "pZ⁻", "pY⁺", "pY⁻", "pX⁺", "pX⁻" ] ],
	[ "Wierzchołki sześcianu", [ "pR⁺", "pR⁻", "pK⁺", "pK⁻", "pG⁺", "pG⁻", "pE⁺", "pE⁻" ] ],
	[ "Środki ścian ośmiościanu (±1/3)", [ "pW⁺", "pW⁻", "pV⁺", "pV⁻", "pU⁺", "pU⁻", "pT⁺", "pT⁻" ] ],
	[ "Środki ścian ścięć/faz (±2/3)", [ "pS⁺", "pS⁻", "pL⁺", "pL⁻", "pH⁺", "pH⁻", "pF⁺", "pF⁻" ] ],
	[ "Środki krawędzi sześcianu", [ "pP⁺", "pP⁻", "pQ⁺", "pQ⁻", "pM⁺", "pM⁻", "pN⁺", "pN⁻", "pI⁺", "pI⁻", "pJ⁺", "pJ⁻" ] ],
	[ "Środki krawędzi ośmiościanu (⁰)", [ "pWˣ⁰", "pWʸ⁰", "pWᶻ⁰", "pVˣ⁰", "pVʸ⁰", "pVᶻ⁰", "pUˣ⁰", "pUʸ⁰", "pUᶻ⁰", "pTˣ⁰", "pTʸ⁰", "pTᶻ⁰" ] ],
	[ "Środki krawędzi faz", [
		"pSᶻ⁺",
		"pSʸ⁺",
		"pSˣ⁺",
		"pSᶻ⁻",
		"pSʸ⁻",
		"pSˣ⁻",
		"pLᶻ⁺",
		"pLʸ⁺",
		"pLˣ⁺",
		"pLᶻ⁻",
		"pLʸ⁻",
		"pLˣ⁻",
		"pHᶻ⁺",
		"pHʸ⁺",
		"pHˣ⁺",
		"pHᶻ⁻",
		"pHʸ⁻",
		"pHˣ⁻",
		"pFᶻ⁺",
		"pFʸ⁺",
		"pFˣ⁺",
		"pFᶻ⁻",
		"pFʸ⁻",
		"pFˣ⁻",
	] ],
];

/**
 * Promień kuli punktu w jednostkach osi: na start, najmniejszy, największy i krok suwaka. Największy jest mniejszy
 * od połowy najmniejszej odległości między punktami (0.41 dla sześcianu ±1), więc kule się nie stykają.
 */
export const WIELKOSC_PUNKTU = [ 0.08, 0.03, 0.2, 0.01 ] as const satisfies readonly [ start: number, min: number, max: number, krok: number ];

/** Obrys kuli: o ile większy od kuli i jaki ma kolor — żeby ciemne punkty (np. p0) były widoczne na ciemnym tle. */
export const SKALA_OBRYSU = 1.3;
export const KOLOR_OBRYSU = "#e6e6ee";

/** O ile pikseli nad punktem stoi jego nazwa. */
export const NAZWA_NAD_PUNKTEM = 26;
