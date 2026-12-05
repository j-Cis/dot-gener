// @project-metadata
// Path: site/client/scena-3d/ustawienia.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

/**
 * Ustawienia wyglądu sceny 3D (perspektywa jest w nawigacji — suwak RZUT). Wartości domyślne pudła, osi, etykiet
 * i płaszczyzny są takie jak w Desmos 3D. Panel boczny wyspy będzie je zmieniał.
 */
export interface Ustawienia3D {
	/** Krawędzie pudła wokół dziedziny. */
	readonly pudlo: boolean;
	/** Osie x, y, z przez początek układu. */
	readonly osie: boolean;
	/** Napisy przy końcach osi (x, y, z) i przekątnych (t, u, v, w, i, j, m, n, p, q). */
	readonly etykietyOsi: boolean;
	/** Siatka na płaszczyźnie z = 0. */
	readonly plaszczyzna: boolean;
	/** Delikatne osie: przekątne pudła t, u, v, w i kierunki przekątnych ścian i, j, m, n, p, q (obiekty-dziedziny.ts). */
	readonly przekatne: boolean;
}

export const USTAWIENIA_DOMYSLNE: Ustawienia3D = { pudlo: true, osie: true, etykietyOsi: true, plaszczyzna: true, przekatne: true };
