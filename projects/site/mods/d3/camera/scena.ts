// @project-metadata
// Path: code/scena-3d/scena.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { AmbientLight, DirectionalLight, Group, type Object3D, Scene, Vector3, WebGLRenderer } from "three";
import type { Dziedzina, Przedzial } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { NapisElementu } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { type Kamera, ustawKamere } from "@/projects/site/mods/d3/camera/kamera.ts";
import type { Nawigacja3D } from "@/projects/site/mods/d3/camera/nawigacja.ts";
import { KOLORY_OSI, obiektyDziedziny, odcinekOsi, przekatna, PRZEKATNE } from "@/projects/site/mods/d3/camera/obiekty-dziedziny.ts";
import { macierzOrientacji } from "@/projects/site/mods/d3/camera/orientacja.ts";
import { rozsunNapisy } from "@/projects/site/mods/d3/camera/rozsun-napisy.ts";
import type { Ustawienia3D } from "@/projects/site/mods/d3/camera/ustawienia.ts";
import { zwolnij } from "@/projects/site/mods/d3/camera/zwolnij.ts";

/**
 * Scena 3D na dwóch płótnach, jak w Desmos 3D: płótno WebGL2 (three.js) rysuje bryły i linie, a leżące nad nim
 * płótno 2D — napisy. Klatkę rysuje się na żądanie (po zmianie stanu), nie w ciągłej pętli.
 *
 * Budowa sceny: `obrotowa` (macierz: obrót × skala) → `swiat` (przesunięcie środka dziedziny do 0) → obiekty
 * w jednostkach danych. Skala sprowadza dziedzinę do sześcianu [−2, 2]³, więc pudło ma zawsze ten sam rozmiar.
 * Obiekty dziedziny (pudło, osie, siatka) buduje sama scena; obiekty elementów (element-sceny.ts) dostaje gotowe
 * przez `ustawElement` i nie wie, czym są; tak samo ich napisy — przez `ustawNapisy`. Światło jest związane z kamerą,
 * więc oświetlenie nie zmienia się przy obracaniu.
 */

/** Bok pudła w jednostkach sceny. */
const BOK = 4;
/** O ile (część szerokości przedziału) napis osi wychodzi poza pudło. */
const ODSUNIECIE_NAPISU = 0.08;
const NAZWY_OSI = [ "x", "y", "z" ] as const;
/** Wysokość czcionki napisów w pikselach CSS i najmniejsza przerwa między napisami rozsuniętymi w rzędzie. */
const ROZMIAR_NAPISU = 16;
const ODSTEP_NAPISOW = 4;

/** Znacznik (napis elementu z tłem): margines tekstu w poziomie, wysokość, promień rogów i kolor ramki — w pikselach CSS. */
const MARGINES_ZNACZNIKA = 5;
const WYSOKOSC_ZNACZNIKA = ROZMIAR_NAPISU + 6;
const ROGI_ZNACZNIKA = 4;
const RAMKA_ZNACZNIKA = "#444444";

/** Napis przed rozsunięciem: tekst, kolor, punkt zaczepienia na ekranie (piksele CSS) i tło (null — sam tekst). */
type NapisNaEkranie = readonly [ tekst: string, kolor: string, x: number, y: number, tlo: string | null ];

/** Wszystko, od czego zależy klatka. */
export interface StanSceny {
	readonly nawigacja: Nawigacja3D;
	readonly dziedzina: Dziedzina;
	readonly ustawienia: Ustawienia3D;
}

/** Scena; `K` — klucze elementów, które można w niej umieścić. */
export interface Scena3D<K extends string> {
	/** Rysuje klatkę. */
	rysuj( stan: StanSceny ): void;
	/** Nowy rozmiar w pikselach CSS; `dpr` — gęstość pikseli ekranu (devicePixelRatio). */
	rozmiar( szerokosc: number, wysokosc: number, dpr: number ): void;
	/** Wstawia, zastępuje albo usuwa (null) obiekt elementu `klucz`; poprzedni obiekt zwalnia. Rysować trzeba osobno. */
	ustawElement( klucz: K, obiekt: Object3D | null ): void;
	/** Ustawia, zastępuje albo usuwa (null) napisy elementu `klucz`. Rysować trzeba osobno. */
	ustawNapisy( klucz: K, napisy: readonly NapisElementu[] | null ): void;
	/** Zwalnia pamięć karty graficznej (także obiekty elementów) i kontekst WebGL. */
	zwolnij(): void;
}

const srodek = ( [ a, b ]: Przedzial ): number => ( a + b ) / 2;

export function utworzScene<K extends string>( plotno: HTMLCanvasElement, napisy: HTMLCanvasElement ): Scena3D<K> {
	const renderer = new WebGLRenderer( { canvas: plotno, antialias: true, alpha: true } );
	renderer.setClearColor( 0x000000, 0 ); // tło daje CSS wyspy
	const scena = new Scene();
	const obrotowa = new Group();
	obrotowa.matrixAutoUpdate = false;
	const swiat = new Group();
	scena.add( obrotowa );
	obrotowa.add( swiat );
	const elementy = new Group();
	swiat.add( elementy );
	const wstawione = new Map<K, Object3D>();
	const napisyElementow = new Map<K, readonly NapisElementu[]>();

	// światło w układzie kamery (kamera na −X, patrzy wzdłuż +X): z przodu, z góry i z boku
	scena.add( new AmbientLight( 0xffffff, 0.9 ) );
	const swiatlo = new DirectionalLight( 0xffffff, 2.2 );
	swiatlo.position.set( -1, 0.6, 1.2 );
	scena.add( swiatlo );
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
			zwolnij( obiekty );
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
		ctx.font = `italic ${ROZMIAR_NAPISU}px 'Times New Roman', serif`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		const lista: NapisNaEkranie[] = [];
		if ( u.etykietyOsi ) {
			// osie x, y, z: nazwa za pudłem, na przedłużeniu osi
			for ( const i of [ 0, 1, 2 ] as const ) {
				if ( !u.osie || odcinekOsi( d, i ) === null ) continue;
				const p = [ 0, 0, 0 ];
				const [ a, b ] = d[i];
				p[i] = b + ( b - a ) * ODSUNIECIE_NAPISU;
				lista.push( [ NAZWY_OSI[i], KOLORY_OSI[i], ...naEkran( p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, k ), null ] );
			}
			// pozostałe osie puli (t … q): nazwa za końcem „+”, w kierunku osi
			if ( u.przekatne ) {
				for ( const [ nazwa, kierunek, kolor ] of PRZEKATNE ) {
					const odcinek = przekatna( d, kierunek );
					if ( odcinek === null ) continue;
					const [ , , , x = 0, y = 0, z = 0 ] = odcinek;
					const dalej = 1 + ODSUNIECIE_NAPISU;
					lista.push( [ nazwa, kolor, ...naEkran( x * dalej, y * dalej, z * dalej, k ), null ] );
				}
			}
		}
		// napisy elementów: nad swoim punktem
		for ( const napisy of napisyElementow.values() ) {
			for ( const [ tekst, kolor, [ x, y, z ], tlo, nad ] of napisy ) {
				const [ sx, sy ] = naEkran( x, y, z, k );
				lista.push( [ tekst, kolor, sx, sy - nad, tlo ] );
			}
		}
		if ( lista.length === 0 ) return;
		const szerokoscNapisu = ( tekst: string, tlo: string | null ) => ctx.measureText( tekst ).width + ( tlo === null ? 0 : 2 * MARGINES_ZNACZNIKA );
		const wysokoscNapisu = lista.some( ( n ) => n[4] !== null ) ? WYSOKOSC_ZNACZNIKA : ROZMIAR_NAPISU;
		// napisy, które w tym rzucie wypadają w tym samym miejscu, stają obok siebie
		const srodki = rozsunNapisy(
			lista.map( ( [ tekst, , x, y, tlo ] ) => [ szerokoscNapisu( tekst, tlo ), x, y ] ),
			[ szerokosc, wysokosc ],
			wysokoscNapisu,
			ODSTEP_NAPISOW,
		);
		lista.forEach( ( [ tekst, kolor, , , tlo ], i ) => {
			const [ x, y ] = srodki[i] ?? [ 0, 0 ];
			if ( tlo !== null ) {
				const w = szerokoscNapisu( tekst, tlo );
				ctx.beginPath();
				ctx.roundRect( x - w / 2, y - WYSOKOSC_ZNACZNIKA / 2, w, WYSOKOSC_ZNACZNIKA, ROGI_ZNACZNIKA );
				ctx.fillStyle = tlo;
				ctx.fill();
				ctx.strokeStyle = RAMKA_ZNACZNIKA;
				ctx.lineWidth = 1;
				ctx.stroke();
			}
			ctx.fillStyle = kolor;
			ctx.fillText( tekst, x, y );
		} );
	}

	return {
		rysuj( { nawigacja: n, dziedzina, ustawienia } ) {
			odswiezObiekty( dziedzina, ustawienia );
			const [ x, y, z ] = dziedzina;
			obrotowa.matrix.copy( macierzOrientacji( n.orientacja ) )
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
		ustawElement( klucz, obiekt ) {
			const stary = wstawione.get( klucz );
			if ( stary === obiekt ) return;
			if ( stary !== undefined ) {
				elementy.remove( stary );
				zwolnij( stary );
				wstawione.delete( klucz );
			}
			if ( obiekt !== null ) {
				elementy.add( obiekt );
				wstawione.set( klucz, obiekt );
			}
		},
		ustawNapisy( klucz, napisy ) {
			if ( napisy === null ) napisyElementow.delete( klucz );
			else napisyElementow.set( klucz, napisy );
		},
		zwolnij() {
			if ( obiekty !== null ) zwolnij( obiekty );
			zwolnij( elementy );
			wstawione.clear();
			napisyElementow.clear();
			renderer.dispose();
		},
	};
}
