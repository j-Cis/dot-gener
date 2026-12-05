// @project-metadata
// Path: site/client/scena-3d/element-sceny.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { FunctionComponent } from "preact";
import type { Object3D } from "three";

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
}

export interface ElementScenyProps {
	readonly scena: PolaczenieZeScena;
}

/** Element sceny: komponent panelu ustawień, który przez `scena` pokazuje swoje obiekty. */
export type ElementSceny = FunctionComponent<ElementScenyProps>;
