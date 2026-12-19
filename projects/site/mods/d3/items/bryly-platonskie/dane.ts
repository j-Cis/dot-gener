// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/dane.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { KluczBrylyPlatonskiej } from "@/projects/site/mods/d3/geom/bryly-platonskie.ts";
import type { Podzial } from "@/projects/site/mods/d3/geom/podzial-scian.ts";
import type { RodzajWezla } from "@/projects/site/mods/d3/geom/wezly.ts";
import type { MiaraSuwaka } from "@/projects/site/mods/d3/items/bryly-platonskie/stan.ts";

/** Nazwy rodzajów węzłów w menu blokad. */
export const NAZWY_RODZAJOW: { readonly [R in RodzajWezla]: string } = {
	wierzcholek: "wierzchołek",
	polowa: "połowa krawędzi",
	srodek: "środek ściany",
	czubek: "czubek wysokości",
};

/** Nazwy sposobów podziału ścian w panelu. */
export const NAZWY_PODZIALOW: { readonly [P in Podzial]: string } = {
	srodek: "ze środka ściany",
	polowy: "z połów krawędzi",
};

/** Nazwy tego, co ustawia suwak podziału ścian. */
export const NAZWY_MIAR: { readonly [M in MiaraSuwaka]: string } = {
	wysokosc: "wysokość",
	bok: "długość boku",
};

/** Największa wysokość czubka — w długościach krawędzi bryły bazowej — i krok suwaka. */
export const MAKS_WYSOKOSCI = 2;
export const KROK_WYSOKOSCI = 0.01;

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

/**
 * Ścianki gwiazdy (ściany piramid wyprowadzone z czubka wysokości przy podziale) są lekko ciemniejsze od zwykłych
 * ścian — przesunięcie jasności w HSL — żeby łatwo je odróżnić.
 */
export const JASNOSC_SCIAN_GWIAZDY = -0.14;

/** Przesunięcie odcienia w HSL: [barwa, nasycenie, jasność], każde −1…1 (barwa: 1 = pełne koło). */
export type PrzesuniecieHSL = readonly [ barwa: number, nasycenie: number, jasnosc: number ];

/**
 * Węzły zakotwiczone — dla diagnostyki mają inny odcień niż pozostałe kule: węzeł 1. blokady jest prawie biały,
 * węzeł 2. blokady — jasny i przesunięty w barwie.
 */
export const ODCIEN_KOTWICY_1: PrzesuniecieHSL = [ 0, -0.2, 0.32 ];
export const ODCIEN_KOTWICY_2: PrzesuniecieHSL = [ 0.12, 0, 0.2 ];

/** Promień kuli węzła (w jednostkach osi; promień sfery opisanej na bryle bazowej to 1). */
export const PROMIEN_KULI = 0.045;
/** Promień belki krawędzi. */
export const PROMIEN_BELKI = 0.015;
/** Krycie ścian na start: bardzo przezroczyste, tylko delikatnie widoczne. Zmienia je suwak „Krycie ścian” (0…1). */
export const KRYCIE_SCIAN = 0.08;
export const KROK_KRYCIA = 0.01;
