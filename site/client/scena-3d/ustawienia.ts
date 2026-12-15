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
	/** Napisy przy końcach osi (x, y, z) i przekątnych (t, u, v, w, e, f, k, l, r, s). */
	readonly etykietyOsi: boolean;
	/** Siatka na płaszczyźnie z = 0. */
	readonly plaszczyzna: boolean;
	/** Delikatne osie: przekątne pudła t, u, v, w i kierunki przekątnych ścian e, f, k, l, r, s (obiekty-dziedziny.ts). */
	readonly przekatne: boolean;
	/**
	 * Cienkie kreski łączące połowy krawędzi pudła, które schodzą się w jednym wierzchołku (np. pK⁺ z pR⁺ przy pT″⁺) —
	 * w każdej ścianie pudła tworzą wpisany kwadrat. To cięcia pudła płaszczyznami T±², U±², V±², W±² (środki pT′±, pU′±, pV′±, pW′±).
	 */
	readonly polowyKrawedzi: boolean;
	/**
	 * Cienkie kreski-cięcia pudła płaszczyznami T±¹, U±¹, V±¹, W±¹ (środki pT±, pU±, pV±, pW±): obie przekątne każdej ściany pudła.
	 */
	readonly cieciaPrzezWierzcholki: boolean;
	/** Ośmiościan foremny z punktów ścianowych pudła (pX±, pY±, pZ±), rysowany jak krawędzie pudła. */
	readonly osmioscian: boolean;
}

export const USTAWIENIA_DOMYSLNE: Ustawienia3D = {
	pudlo: true,
	osie: true,
	etykietyOsi: true,
	plaszczyzna: true,
	przekatne: true,
	polowyKrawedzi: true,
	cieciaPrzezWierzcholki: true,
	osmioscian: true,
};
