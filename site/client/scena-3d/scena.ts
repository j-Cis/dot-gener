// @project-metadata
// Path: site/client/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { Group, Scene, Vector3, WebGLRenderer } from "three";
import type { Dziedzina, Przedzial } from "@/site/client/scena-3d/dziedzina.ts";
import { type Kamera, ustawKamere } from "@/site/client/scena-3d/kamera.ts";
import type { Nawigacja3D } from "@/site/client/scena-3d/nawigacja.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, zwolnijObiekty } from "@/site/client/scena-3d/obiekty-dziedziny.ts";
import { orientacja } from "@/site/client/scena-3d/orientacja.ts";
import type { Ustawienia3D } from "@/site/client/scena-3d/ustawienia.ts";

/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
 */

/** Bok pudła w jednostkach sceny. */
const BOK = 4;
/** O ile (część szerokości przedziału) napis osi wychodzi poza pudło. */
const ODSUNIECIE_NAPISU = 0.08;
const NAZWY_OSI = [ "x", "y", "z" ] as const;

/** Wszystko, od czego zależy klatka. */
export interface StanSceny {
	readonly nawigacja: Nawigacja3D;
	readonly dziedzina: Dziedzina;
	readonly ustawienia: Ustawienia3D;
}

export interface Scena3D {
	/** Rysuje klatkę. */
	rysuj( stan: StanSceny ): void;
	/** Nowy rozmiar w pikselach CSS; `dpr` — gęstość pikseli ekranu (devicePixelRatio). */
	rozmiar( szerokosc: number, wysokosc: number, dpr: number ): void;
	/** Zwalnia pamięć karty graficznej i kontekst WebGL. */
	zwolnij(): void;
}

const srodek = ( [ a, b ]: Przedzial ): number => ( a + b ) / 2;

export function utworzScene( plotno: HTMLCanvasElement, napisy: HTMLCanvasElement ): Scena3D {
	const renderer = new WebGLRenderer( { canvas: plotno, antialias: true, alpha: true } );
	renderer.setClearColor( 0x000000, 0 ); // tło daje CSS wyspy
	const scena = new Scene();
	const obrotowa = new Group();
	obrotowa.matrixAutoUpdate = false;
	const swiat = new Group();
	scena.add( obrotowa );
	obrotowa.add( swiat );
	const ctx = napisy.getContext( "2d" );

	let kamera: Kamera | null = null;
	let obiekty: Group | null = null;
	/** Dziedzina i ustawienia, z których zbudowano `obiekty` — przebudowa tylko po ich zmianie. */
	let zbudowaneZ: readonly [ Dziedzina, Ustawienia3D ] | null = null;
	let szerokosc = 1, wysokosc = 1, dpr = 1;

	function odswiezObiekty( d: Dziedzina, u: Ustawienia3D ): void {
		if ( zbudowaneZ !== null && zbudowaneZ[0] === d && zbudowaneZ[1] === u ) return;
		zbudowaneZ = [ d, u ];
		if ( obiekty !== null ) {
			swiat.remove( obiekty );
			zwolnijObiekty( obiekty );
		}
		obiekty = obiektyDziedziny( d, u );
		swiat.add( obiekty );
	}

	/** Punkt w jednostkach danych → piksele CSS na płótnie (po narysowaniu klatki, gdy macierze są aktualne). */
	function naEkran( x: number, y: number, z: number, k: Kamera ): readonly [ x: number, y: number ] {
		const v = new Vector3( x, y, z ).applyMatrix4( swiat.matrixWorld ).project( k );
		return [ ( v.x + 1 ) / 2 * szerokosc, ( 1 - v.y ) / 2 * wysokosc ];
	}

	function rysujNapisy( d: Dziedzina, u: Ustawienia3D, k: Kamera ): void {
		if ( !ctx ) return;
		ctx.setTransform( dpr, 0, 0, dpr, 0, 0 );
		ctx.clearRect( 0, 0, szerokosc, wysokosc );
		if ( !u.osie || !u.etykietyOsi ) return;
		ctx.font = "italic 16px 'Times New Roman', serif";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		for ( const i of [ 0, 1, 2 ] as const ) {
			if ( odcinekOsi( d, i ) === null ) continue;
			const p = [ 0, 0, 0 ];
			const [ a, b ] = d[i];
			p[i] = b + ( b - a ) * ODSUNIECIE_NAPISU;
			const [ sx, sy ] = naEkran( p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, k );
			ctx.fillStyle = KOLORY_OSI[i];
			ctx.fillText( NAZWY_OSI[i], sx, sy );
		}
	}

	return {
		rysuj( { nawigacja: n, dziedzina, ustawienia } ) {
			odswiezObiekty( dziedzina, ustawienia );
			const [ x, y, z ] = dziedzina;
			obrotowa.matrix.copy( orientacja( n.obrot, n.odchylenie, n.rotacja ) )
				.scale( new Vector3( BOK / ( x[1] - x[0] ), BOK / ( y[1] - y[0] ), BOK / ( z[1] - z[0] ) ) );
			obrotowa.matrixWorldNeedsUpdate = true;
			swiat.position.set( -srodek( x ), -srodek( y ), -srodek( z ) );
			kamera = ustawKamere( kamera, n.rzut, szerokosc / wysokosc, 2 ** n.zoom );
			renderer.render( scena, kamera );
			rysujNapisy( dziedzina, ustawienia, kamera );
		},
		rozmiar( w, h, gestosc ) {
			szerokosc = Math.max( 1, w );
			wysokosc = Math.max( 1, h );
			dpr = gestosc;
			renderer.setPixelRatio( dpr );
			renderer.setSize( szerokosc, wysokosc, false ); // rozmiar CSS ustala układ wyspy
			napisy.width = Math.round( szerokosc * dpr );
			napisy.height = Math.round( wysokosc * dpr );
		},
		zwolnij() {
			if ( obiekty !== null ) zwolnijObiekty( obiekty );
			renderer.dispose();
		},
	};
}
