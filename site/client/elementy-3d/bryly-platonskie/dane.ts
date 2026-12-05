// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { KluczBrylyPlatonskiej } from "@/site/common/geom3d/bryly-platonskie.ts";
import type { Wektor3 } from "@/site/common/geom3d/wektor3.ts";

/**
 * Kierunki, na których może leżeć wybrany wierzchołek bryły. Prosta przez środek i ten wierzchołek staje się osią
 * obrotu bryły; obrót wokół niej ustawia suwak.
 */
export const KIERUNKI = [
	[ 1, 0, 0 ],
	[ 0, 1, 0 ],
	[ 0, 0, 1 ],
	[ 1, 1, 1 ],
	[ -1, 1, 1 ],
	[ 1, -1, 1 ],
	[ 1, 1, -1 ],
	[ 1, 0, 1 ],
	[ -1, 0, 1 ],
	[ 0, 1, 1 ],
	[ 0, -1, 1 ],
	[ 1, 1, 0 ],
	[ -1, 1, 0 ],
] as const satisfies readonly Wektor3[];

/** Kierunek na start: wierzchołek na osi z, czyli „do góry”. */
export const KIERUNEK_DOMYSLNY = 2;

/** Kolory brył — różne od kolorów osi (czerwony, zielony, niebieski). */
export const KOLORY: { readonly [K in KluczBrylyPlatonskiej]: string } = {
	czworoscian: "#fa7e19",
	szescian: "#9b6cf0",
	osmioscian: "#1fb5a8",
	dwunastoscian: "#e05bb5",
	dwudziestoscian: "#e3c13b",
};

/**
 * Odcień kul i belek względem koloru bryły — przesunięcie jasności w HSL (−1…1): kule jaśniejsze, belki ciemniejsze,
 * żeby węzły nie zlewały się z krawędziami.
 */
export const JASNOSC_KUL = 0.16;
export const JASNOSC_BELEK = -0.1;

/** Przesunięcie odcienia w HSL: [barwa, nasycenie, jasność], każde −1…1 (barwa: 1 = pełne koło). */
export type PrzesuniecieHSL = readonly [ barwa: number, nasycenie: number, jasnosc: number ];

/**
 * Węzły zakotwiczone — dla diagnostyki mają inny odcień niż pozostałe kule: pierwszy (na kierunku „1. wierzchołek na”)
 * jest prawie biały, drugi (na kierunku „2. wierzchołek na”) jasny i przesunięty w barwie.
 */
export const ODCIEN_KOTWICY_1: PrzesuniecieHSL = [ 0, -0.2, 0.32 ];
export const ODCIEN_KOTWICY_2: PrzesuniecieHSL = [ 0.12, 0, 0.2 ];

/** Promień kuli wierzchołka (w jednostkach osi; promień sfery opisanej na bryle to 1). */
export const PROMIEN_KULI = 0.045;
/** Promień belki krawędzi. */
export const PROMIEN_BELKI = 0.015;
/** Krycie ścian: bardzo przezroczyste, tylko delikatnie widoczne. */
export const KRYCIE_SCIAN = 0.08;
