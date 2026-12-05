// @project-metadata
// Path: site/client/scena-3d/nawigacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

/**
 * Nawigacja sceny: trzy kąty widoku, powiększenie i rodzaj rzutu. Ustawia się je tylko suwakami pod sceną
 * i przyciskami szybkich widoków — kursor na scenie niczego nie zmienia.
 */
export interface Nawigacja3D {
	/** OBRÓT — azymut kamery w stopniach: kąt od osi +x w stronę osi +y. */
	readonly obrot: number;
	/** ODCHYLENIE — wysokość kamery nad płaszczyzną XY w stopniach: 0 = z boku, 90 = z góry, −90 = z dołu. */
	readonly odchylenie: number;
	/** ROTACJA — obrót obrazu wokół osi patrzenia w stopniach, dodatni przeciwnie do ruchu wskazówek zegara. */
	readonly rotacja: number;
	/** ZOOM — powiększenie jako wykładnik potęgi dwójki: 0 = ×1, 1 = ×2, −1 = ×0,5. */
	readonly zoom: number;
	/**
	 * RZUT — zniekształcenie perspektywy, jak w Desmos 3D: 0 = rzut równoległy, 1 = perspektywa domyślna,
	 * 6,25 = najsilniejsza (kamera 8 jednostek od środka).
	 */
	readonly rzut: number;
}

/** Zakres suwaka: [min, max, krok]. */
export type Zakres = readonly [ min: number, max: number, krok: number ];

export const ZAKRESY: { readonly [K in keyof Nawigacja3D]: Zakres } = {
	obrot: [ -180, 180, 1 ],
	odchylenie: [ -90, 90, 1 ],
	rotacja: [ -180, 180, 1 ],
	zoom: [ -2, 4, 0.05 ],
	rzut: [ 0, 6.25, 0.05 ],
};

/** Wysokość kamery patrzącej wzdłuż przekątnej sześcianu: atan(1/√2) ≈ 35,26°. */
const KAT_PRZEKATNEJ = Math.atan( Math.SQRT1_2 ) * 180 / Math.PI;

/**
 * Szybkie widoki: [obrót, odchylenie]; rotacja wraca do 0.
 * ISOMETR. patrzy wzdłuż przekątnej [1, −1, 1] (z tej samej strony co domyślny widok Desmos 3D),
 * „x+y+z=0” — wzdłuż normalnej [1, 1, 1], więc ta płaszczyzna leży równolegle do ekranu.
 * Oba to rzut izometryczny (w rzucie równoległym), tylko z dwóch różnych stron.
 */
export const WIDOKI = {
	"ISOMETR.": [ -45, KAT_PRZEKATNEJ ],
	XY: [ -90, 90 ],
	XZ: [ -90, 0 ],
	YZ: [ 0, 0 ],
	"x+y+z=0": [ 45, KAT_PRZEKATNEJ ],
} as const satisfies Readonly<Record<string, readonly [ obrot: number, odchylenie: number ]>>;

export type Widok = keyof typeof WIDOKI;

export const NAWIGACJA_DOMYSLNA: Nawigacja3D = { obrot: WIDOKI["ISOMETR."][0], odchylenie: WIDOKI["ISOMETR."][1], rotacja: 0, zoom: 0, rzut: 1 };
