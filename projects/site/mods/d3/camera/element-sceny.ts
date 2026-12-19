// @project-metadata
// Path: code/scena-3d/element-sceny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { FunctionComponent } from "preact";
import type { Object3D } from "three";
import type { Dziedzina } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Napis elementu na scenie: tekst, kolor tekstu, położenie w jednostkach osi, tło (null — sam tekst, kolor — znacznik
 * z tłem jak w tabeli) i o ile pikseli nad tym położeniem stoi napis. Kanwa rozsuwa napisy elementów razem z napisami
 * osi, więc w żadnym rzucie nie nachodzą na siebie.
 */
export type NapisElementu = readonly [ tekst: string, kolor: string, polozenie: Wektor3, tlo: string | null, nad: number ];

/**
 * Kontrakt między Kanwa3D a elementami, które się na niej umieszcza (bryły, później wykresy…). Kanwa nie wie, czym
 * jest element: pokazuje w panelu jego komponent i przyjmuje od niego obiekt three.js. Element nie wie, jak kanwa
 * rysuje: dostaje tylko to połączenie.
 */
export interface PolaczenieZeScena {
	/**
	 * Wstawia obiekt elementu do sceny; kolejne wywołanie go zastępuje, a `null` usuwa. Współrzędne są w jednostkach
	 * osi (danych), środek układu w (0, 0, 0). Zastąpiony albo usunięty obiekt kanwa zwalnia (zwolnij.ts).
	 */
	readonly ustaw: ( obiekt: Object3D | null ) => void;
	/** Prosi o nową klatkę po zmianie obiektu w miejscu (macierz, dzieci, widoczność). */
	readonly odswiez: () => void;
	/** Ustawia napisy elementu; kolejne wywołanie je zastępuje, a `null` usuwa. */
	readonly napisy: ( lista: readonly NapisElementu[] | null ) => void;
}

export interface ElementScenyProps {
	readonly scena: PolaczenieZeScena;
	/** Zakres osi kanwy (pudło) — dla elementów, które coś na nim kładą. */
	readonly dziedzina: Dziedzina;
}

/** Element sceny: komponent panelu ustawień, który przez `scena` pokazuje swoje obiekty. */
export type ElementSceny = FunctionComponent<ElementScenyProps>;
