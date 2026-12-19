// @project-metadata
// Path: code/scena-3d/nawigacja.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { KIERUNKI_WIDOKOW, type NazwaOsiWidoku } from "@/projects/site/mods/d3/geom/osie.ts";
import { type Kwaternion, obrocWokolOsiEkranu, orientacjaZKierunku, type OsEkranu } from "@/projects/site/mods/d3/camera/orientacja.ts";

/**
 * Nawigacja sceny: orientacja, trzy suwaki kątów, powiększenie i rodzaj rzutu. Ustawia się je tylko suwakami pod
 * sceną i przyciskami szybkich widoków — kursor na scenie niczego nie zmienia.
 *
 * Suwaki kątów obracają scenę wokół osi ekranu przez p0 (orientacja.ts), niezależnie od jej położenia: przesunięcie
 * suwaka o Δ obraca scenę o Δ wokół jego osi. Wartość suwaka to więc suma jego obrotów od ostatniego szybkiego widoku.
 * Obroty wokół różnych osi nie są przemienne, więc powrót suwaków do 0 w innej kolejności nie musi wrócić do widoku —
 * do tego są szybkie widoki, które ustawiają orientację i zerują suwaki kątów.
 */
export interface Nawigacja3D {
	/** Orientacja sceny względem ekranu. */
	readonly orientacja: Kwaternion;
	/** OBRÓT — obrót wokół ⬛oʸ (pionowej osi ekranu) w stopniach; dodatni przesuwa bliższą stronę sceny w lewo. */
	readonly obrot: number;
	/** ODCHYLENIE — obrót wokół ⬛oˣ (poziomej osi ekranu) w stopniach; dodatni pochyla górę sceny do patrzącego. */
	readonly odchylenie: number;
	/** ROTACJA — obrót wokół ⬛oᶻ (osi patrzenia) w stopniach; dodatni przeciwnie do ruchu wskazówek zegara. */
	readonly rotacja: number;
	/** ZOOM — powiększenie jako wykładnik potęgi dwójki: 0 = ×1, 1 = ×2, −1 = ×0,5. */
	readonly zoom: number;
	/**
	 * RZUT — zniekształcenie perspektywy, jak w Desmos 3D: 0 = rzut równoległy, 1 = perspektywa domyślna,
	 * 6,25 = najsilniejsza (kamera 8 jednostek od środka).
	 */
	readonly rzut: number;
}

/** Suwaki kątów — każdy obraca scenę wokół swojej osi ekranu. */
export type KatNawigacji = "obrot" | "odchylenie" | "rotacja";

/** Wszystkie suwaki nawigacji. */
export type SuwakNawigacji = KatNawigacji | "zoom" | "rzut";

/** Zakres suwaka: [min, max, krok]. */
export type Zakres = readonly [ min: number, max: number, krok: number ];

export const ZAKRESY: { readonly [K in SuwakNawigacji]: Zakres } = {
	obrot: [ -180, 180, 1 ],
	odchylenie: [ -180, 180, 1 ],
	rotacja: [ -180, 180, 1 ],
	zoom: [ -2, 4, 0.05 ],
	rzut: [ 0, 6.25, 0.05 ],
};

/** Oś ekranu każdego kąta i znak, z jakim przesunięcie suwaka staje się obrotem (kierunki jak w opisach pól). */
const OSIE_KATOW: { readonly [K in KatNawigacji]: readonly [ os: OsEkranu, znak: 1 | -1 ] } = {
	obrot: [ "oʸ", -1 ],
	odchylenie: [ "oˣ", 1 ],
	rotacja: [ "oᶻ", -1 ],
};

export const czyKat = ( k: SuwakNawigacji ): k is KatNawigacji => k in OSIE_KATOW;

/** Nowa wartość suwaka kąta: scena obraca się o różnicę wokół osi ekranu tego kąta. */
export function obroc( n: Nawigacja3D, k: KatNawigacji, wartosc: number ): Nawigacja3D {
	const [ os, znak ] = OSIE_KATOW[k];
	return { ...n, [k]: wartosc, orientacja: obrocWokolOsiEkranu( n.orientacja, os, znak * ( wartosc - n[k] ) ) };
}

/** Ten sam widok z drugiej strony: pół obrotu wokół ⬛oʸ. */
export const drugaStrona = ( q: Kwaternion ): Kwaternion => obrocWokolOsiEkranu( q, "oʸ", 180 );

/**
 * Szybki widok „⊥os”: patrzymy wzdłuż osi, więc płaszczyzna ⊥os leży równolegle do ekranu. Z przodu kamera stoi
 * po stronie końca „+” osi, z tyłu — po przeciwnej; oś z świata jest do góry ekranu. Przy patrzeniu pionowo (oś z)
 * azymut nie wynika z kierunku — bierzemy −90°, żeby oś x szła w prawo, a y do góry.
 */
export function widokNaOs( os: NazwaOsiWidoku, zTylu: boolean ): Kwaternion {
	const [ x, y, z ] = KIERUNKI_WIDOKOW[os];
	const wysokosc = Math.asin( z / Math.hypot( x, y, z ) ) * 180 / Math.PI;
	const azymut = x === 0 && y === 0 ? -90 : Math.atan2( y, x ) * 180 / Math.PI;
	return zTylu ? orientacjaZKierunku( azymut + 180, -wysokosc ) : orientacjaZKierunku( azymut, wysokosc );
}

/**
 * Widok na start: ⊥v z tyłu — kamera od strony (1, −1, 1), czyli końca „−” osi v (pV″⁻). To rzut izometryczny z tej samej
 * strony co domyślny widok Desmos 3D.
 */
export const NAWIGACJA_DOMYSLNA: Nawigacja3D = { orientacja: widokNaOs( "v", true ), obrot: 0, odchylenie: 0, rotacja: 0, zoom: 0, rzut: 1 };
