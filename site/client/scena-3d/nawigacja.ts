// @project-metadata
// Path: site/client/scena-3d/nawigacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaOsi, OSIE } from "@/site/common/geom3d/osie.ts";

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

/**
 * Szybki widok „⊥os”: patrzymy wzdłuż osi, więc płaszczyzna ⊥os leży równolegle do ekranu. Z przodu kamera stoi
 * po stronie końca „+” osi, z tyłu — po przeciwnej. Zwraca [obrót, odchylenie]; rotacja wraca do 0.
 * Przy patrzeniu pionowo (oś z) azymut nie wynika z kierunku — bierzemy −90°, żeby oś x szła w prawo, a y do góry.
 */
export function widokNaOs( os: NazwaOsi, zTylu: boolean ): readonly [ obrot: number, odchylenie: number ] {
	const [ x, y, z ] = OSIE[os];
	const odchylenie = Math.asin( z / Math.hypot( x, y, z ) ) * 180 / Math.PI;
	const obrot = x === 0 && y === 0 ? -90 : Math.atan2( y, x ) * 180 / Math.PI;
	return zTylu ? odwroc( obrot, odchylenie ) : [ obrot, odchylenie ];
}

/** Ten sam kierunek patrzenia z drugiej strony: kamera po przeciwnej stronie środka. */
export function odwroc( obrot: number, odchylenie: number ): readonly [ obrot: number, odchylenie: number ] {
	const o = obrot + 180;
	return [ o > 180 ? o - 360 : o, -odchylenie ];
}

/**
 * Widok na start: ⊥u z tyłu — kamera od strony (1, −1, 1), czyli końca „−” osi u. To rzut izometryczny z tej samej
 * strony co domyślny widok Desmos 3D.
 */
const START = widokNaOs( "u", true );

export const NAWIGACJA_DOMYSLNA: Nawigacja3D = { obrot: START[0], odchylenie: START[1], rotacja: 0, zoom: 0, rzut: 1 };
