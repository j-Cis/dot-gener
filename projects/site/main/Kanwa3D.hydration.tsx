// @project-metadata
// Path: code/Kanwa3D.hydration.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { Object3D } from "three";
import { hydrate } from "@cis/tsx-web/page/hydration";
import { Cockpit } from "@cis/tsx-web/elements/cockpit";
import { Section } from "@cis/tsx-web/elements/section";

import { ELEMENTY_3D, type KluczElementu3D } from "@/projects/site/main/context/hydration-registries-3d.ts";
import { dziedzinaSymetryczna } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { NapisElementu, PolaczenieZeScena } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { czyKat, drugaStrona, type Nawigacja3D, NAWIGACJA_DOMYSLNA, obroc, type SuwakNawigacji, widokNaOs, ZAKRESY } from "@/projects/site/mods/d3/camera/nawigacja.ts";
import { type Scena3D, utworzScene } from "@/projects/site/mods/d3/camera/scena.ts";
import { USTAWIENIA_DOMYSLNE } from "@/projects/site/mods/d3/camera/ustawienia.ts";
import { czyNazwaOsi, type NazwaOsiWidoku, NAZWY_OSI_WIDOKOW, RODZINY_OSI_FAZ, rownaniePlaszczyzny } from "@/projects/site/mods/d3/geom/osie.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";

/**
 * Wyspa do eksperymentów z kanwą 3D: panel ustawień, scena i pasek suwaków nawigacji pod nią.
 * Widok zmienia się tylko suwakami (OBRÓT, ODCHYLENIE, ROTACJA, ZOOM, RZUT) i przyciskami szybkich widoków pod nimi;
 * kursor na scenie niczego nie zmienia, a kółko myszy przewija stronę. OBRÓT, ODCHYLENIE i ROTACJA obracają scenę
 * wokół osi ekranu przez p0: pionowej ⬛oʸ, poziomej ⬛oˣ i osi patrzenia ⬛oᶻ (scena-3d/nawigacja.ts).
 *
 * Kanwa nie zna elementów, które się na niej umieszcza: strona wybiera je kluczami z rejestru
 * (registries/for-island-3d.ts), a każdy element dostaje w panelu swoją sekcję i połączenie ze sceną
 * (scena-3d/element-sceny.ts).
 */

/** Długość CSS wysokości wyspy. */
export type Dlugosc3D = `${number}${"rem" | "em" | "px" | "vh"}`;

export interface Kanwa3DProps {
	/** Wysokość całej wyspy (z paskiem suwaków). Domyślnie "70vh". */
	height?: Dlugosc3D;
	/** Początkowa szerokość panelu w pikselach. Domyślnie 320, jak w Desmos. */
	panelWidth?: number;
	/** Elementy umieszczane na kanwie — klucze z registries/for-island-3d.ts. */
	elements?: readonly KluczElementu3D[];
	/** Zakres osi: na każdej od −range do range. Domyślnie 10, jak w Desmos. */
	range?: number;
}

const MIN_PANEL = 200;
/** Panel zajmuje najwyżej taką część szerokości wyspy. */
const MAX_PANEL = 0.6;

const stopnie = ( v: number ): string => `${Math.round( v * 10 ) / 10}°`;

/** Suwak nawigacji: [klucz, napis, wartość do wyświetlenia, opcjonalne napisy na końcach]. */
type Suwak = readonly [ klucz: SuwakNawigacji, napis: string, wartosc: ( v: number ) => string, konce?: readonly [ poczatek: string, koniec: string ] ];

const SUWAKI: readonly Suwak[] = [
	[ "obrot", "OBRÓT", stopnie ],
	[ "odchylenie", "ODCHYLENIE", stopnie ],
	[ "rotacja", "ROTACJA", stopnie ],
	[ "zoom", "ZOOM", ( z ) => `×${( 2 ** z ).toFixed( 2 )}` ],
	[ "rzut", "RZUT", ( p ) => p.toFixed( 2 ), [ "równoległy", "perspektywiczny" ] ],
];

/** Opis przycisku szybkiego widoku ⊥os. */
const opisWidoku = ( os: NazwaOsiWidoku, zTylu: boolean ): string =>
	`Rzut na płaszczyznę ⊥${os}: ${rownaniePlaszczyzny( os )} — ${zTylu ? "z tyłu, od strony −" : "z przodu, od strony +"}${os}`;

/** Kolory przycisku szybkiego widoku — jak oś w systemie (punkty/kolory.ts); osie faz w kolorze swojej osi układu. */
const stylWidoku = ( os: NazwaOsiWidoku ): string => {
	const [ tlo, tekst ] = KOLORY_PUNKTOW[czyNazwaOsi( os ) ? os : RODZINY_OSI_FAZ[os]];
	return `background: ${tlo}; color: ${tekst}`;
};

/** Ikony przycisku pełnego ekranu: narożniki na zewnątrz (wejście) i do środka (wyjście). */
const IKONA_PELNY = "M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4";
const IKONA_WYJDZ = "M7 3v4H3M13 3v4h4M17 13h-4v4M3 13h4v4";

export default hydrate(
	import.meta.url,
	function Kanwa3D( { height = "70vh", panelWidth = 320, elements = [], range = 10 }: Kanwa3DProps ) {
		const wyspa = useRef<HTMLDivElement>( null );
		const scenaEl = useRef<HTMLDivElement>( null );
		const plotno = useRef<HTMLCanvasElement>( null );
		const napisy = useRef<HTMLCanvasElement>( null );
		const scena = useRef<Scena3D<KluczElementu3D> | null>( null );
		const raf = useRef<number | null>( null );
		const zmienPanel = ( _strona: unknown, _szuflada: unknown, px: number ) => {
			const max = ( wyspa.current?.clientWidth ?? 0 ) * MAX_PANEL;
			setPanel( Math.round( Math.max( MIN_PANEL, Math.min( max, px ) ) ) );
		};
		// const uchwyt = useRef<{ id: number; x: number; szerokosc: number } | null>( null );
		const [ nawigacja, setNawigacja ] = useState<Nawigacja3D>( NAWIGACJA_DOMYSLNA );
		const [ panel, setPanel ] = useState( panelWidth );
		const [ suwakiOtwarte, setSuwakiOtwarte ] = useState( true );
		const [ widokiOtwarte, setWidokiOtwarte ] = useState( true );
		const [ panelOtwarty, setPanelOtwarty ] = useState( true );
		const [ pelnyEkran, setPelnyEkran ] = useState( false );
		/** Szybkie widoki od strony końca „−” osi (z tyłu płaszczyzny) zamiast „+”. */
		const [ zTylu, setZTylu ] = useState( false );
		/** Siatka na płaszczyźnie XY (z = 0): wł./wył. Ustawienia zmieniają się tylko z nią, więc scena przebudowuje siatkę tylko po przełączeniu. */
		const [ siatka, setSiatka ] = useState( USTAWIENIA_DOMYSLNE.plaszczyzna );
		const ustawienia = useMemo( () => ( { ...USTAWIENIA_DOMYSLNE, plaszczyzna: siatka } ), [ siatka ] );
		const ustawieniaTeraz = useRef( ustawienia );
		ustawieniaTeraz.current = ustawienia;
		/** Nawigacja i dziedzina z ostatniego renderu — dla klatki rysowanej poza renderem (ResizeObserver, rAF). */
		const nawigacjaTeraz = useRef( nawigacja );
		nawigacjaTeraz.current = nawigacja;
		const dziedzina = useMemo( () => dziedzinaSymetryczna( range ), [ range ] );
		const dziedzinaTeraz = useRef( dziedzina );
		dziedzinaTeraz.current = dziedzina;
		/** Elementy bez powtórzeń, w kolejności podanej przez stronę. */
		const klucze = useMemo( () => [ ...new Set( elements ) ], [ elements.join( "\n" ) ] );

		const rysuj = () => {
			raf.current = null;
			scena.current?.rysuj( { nawigacja: nawigacjaTeraz.current, dziedzina: dziedzinaTeraz.current, ustawienia: ustawieniaTeraz.current } );
		};
		const zaplanuj = () => {
			if ( raf.current === null ) raf.current = requestAnimationFrame( rysuj );
		};

		/**
		 * Obiekty i napisy elementów oraz ich połączenia ze sceną. Elementy (dzieci w panelu) wstawiają je w swoich
		 * efektach, a te działają przed efektem wyspy, który tworzy scenę — dlatego czekają tu, aż scena powstanie.
		 */
		const obiekty = useRef( new Map<KluczElementu3D, Object3D>() );
		const napisyElementow = useRef( new Map<KluczElementu3D, readonly NapisElementu[]>() );
		const polaczenia = useRef( new Map<KluczElementu3D, PolaczenieZeScena>() );
		const polaczenie = ( k: KluczElementu3D ): PolaczenieZeScena => {
			let p = polaczenia.current.get( k );
			if ( p === undefined ) {
				p = {
					ustaw: ( o ) => {
						if ( o === null ) obiekty.current.delete( k );
						else obiekty.current.set( k, o );
						scena.current?.ustawElement( k, o );
						zaplanuj();
					},
					odswiez: zaplanuj,
					napisy: ( lista ) => {
						if ( lista === null ) napisyElementow.current.delete( k );
						else napisyElementow.current.set( k, lista );
						scena.current?.ustawNapisy( k, lista );
						zaplanuj();
					},
				};
				polaczenia.current.set( k, p );
			}
			return p;
		};

		useEffect( () => {
			const el = scenaEl.current, p = plotno.current, n = napisy.current;
			if ( !el || !p || !n ) return;
			const s = utworzScene<KluczElementu3D>( p, n );
			scena.current = s;
			for ( const [ k, o ] of obiekty.current ) s.ustawElement( k, o );
			for ( const [ k, l ] of napisyElementow.current ) s.ustawNapisy( k, l );
			const ro = new ResizeObserver( () => {
				s.rozmiar( el.clientWidth, el.clientHeight, globalThis.devicePixelRatio || 1 );
				rysuj(); // od razu, w tej samej klatce co zmiana rozmiaru — bez mignięcia pustego płótna
			} );
			ro.observe( el );
			return () => {
				ro.disconnect();
				if ( raf.current !== null ) cancelAnimationFrame( raf.current );
				s.zwolnij();
				scena.current = null;
			};
		}, [] );

		// nowa klatka po każdej zmianie nawigacji, zakresu osi albo ustawień
		useEffect( zaplanuj, [ nawigacja, dziedzina, ustawienia ] );

		const zmien = ( k: SuwakNawigacji, v: number ) => {
			const [ min, max ] = ZAKRESY[k];
			const w = Math.min( max, Math.max( min, v ) );
			setNawigacja( ( n ) => czyKat( k ) ? obroc( n, k, w ) : { ...n, [k]: w } );
		};
		/** Szybki widok: ustawia orientację i zeruje suwaki kątów. */
		const pokazWidok = ( os: NazwaOsiWidoku ) => {
			setNawigacja( ( n ) => ( { ...n, orientacja: widokNaOs( os, zTylu ), obrot: 0, odchylenie: 0, rotacja: 0 } ) );
		};
		/** Przełącza przód/tył dla kolejnych widoków i od razu obraca scenę na drugą stronę (pół obrotu wokół ⬛oʸ). */
		const odwrocStrone = () => {
			setZTylu( ( z ) => !z );
			setNawigacja( ( n ) => ( { ...n, orientacja: drugaStrona( n.orientacja ) } ) );
		};

		// pełny ekran całej wyspy; stan czytamy ze zdarzenia, bo wyjść można też klawiszem Esc
		useEffect( () => {
			const zmiana = () => setPelnyEkran( wyspa.current !== null && document.fullscreenElement === wyspa.current );
			document.addEventListener( "fullscreenchange", zmiana );
			return () => document.removeEventListener( "fullscreenchange", zmiana );
		}, [] );
		const przelaczPelnyEkran = () => {
			const el = wyspa.current;
			if ( el === null ) return;
			const zadanie = document.fullscreenElement === el ? document.exitFullscreen() : el.requestFullscreen();
			zadanie.catch( ( blad: unknown ) => console.warn( "Kanwa3D: pełny ekran niedostępny", blad ) );
		};

		// uchwyt między panelem a sceną: zmiana szerokości panelu
		// const uchwytDown = ( e: PointerEvent ) => {
		// 	if ( e.currentTarget instanceof HTMLElement ) e.currentTarget.setPointerCapture( e.pointerId );
		// 	uchwyt.current = { id: e.pointerId, x: e.clientX, szerokosc: panel };
		// };
		// const uchwytMove = ( e: PointerEvent ) => {
		// 	const u = uchwyt.current;
		// 	if ( u === null || u.id !== e.pointerId ) return;
		// 	const max = ( wyspa.current?.clientWidth ?? 0 ) * MAX_PANEL;
		// 	setPanel( Math.round( Math.max( MIN_PANEL, Math.min( max, u.szerokosc + e.clientX - u.x ) ) ) );
		// };
		// const uchwytUp = () => {
		// 	uchwyt.current = null;
		// };

		return (
			<Cockpit
					rootRef={wyspa}
					class="kanwa3d"
					style={`height: ${height}`}
					axisMode="ColRow"
					fill={false}
					defaultKeepMounted
					left={[ {
						id: "kanwa3d-panel",
						open: panelOtwarty,
						size: `${panel}px`,
						class: "kanwa3d-panel",
						resize: { enabled: true, class: "kanwa3d-uchwyt" },
						content: (
							<>
								<header class="kanwa3d-panel-naglowek">
									<span>Ustawienia</span>
									<button type="button" class="kanwa3d-przycisk" title="Ukryj panel" aria-label="Ukryj panel" onClick={() => setPanelOtwarty( false )}>
										«
									</button>
								</header>
								<div class="kanwa3d-panel-tresc">
									{klucze.length === 0 && <p class="kanwa3d-pusto">Brak elementów na kanwie.</p>}
									{klucze.map( ( k, i ) => {
										const [ tytul, Element ] = ELEMENTY_3D[k];
										return (
											<Section prefix={`${i}.`} title={tytul} titleLevel="h3" titleClass="kanwa3d-sekcja-tytul" titleSize="1.125rem" key={k} class="kanwa3d-sekcja" collapsible collapsed hrefDisable>
												<Element scena={polaczenie( k )} dziedzina={dziedzina} />
											</Section>
										);
									} )}
								</div>
							</>
						),
					} ]}
					bottom={[
						{
							id: "kanwa3d-suwaki",
							open: suwakiOtwarte,
							class: "kanwa3d-suwaki",
							content: SUWAKI.map( ( [ k, napis, wartosc, konce ] ) => {
								const [ min, max, krok ] = ZAKRESY[k];
								return (
									<label key={k} class="kanwa3d-suwak">
										<span class="kanwa3d-suwak-opis">
											<span class="kanwa3d-suwak-napis">{napis}</span>
											<output class="kanwa3d-suwak-wartosc">{wartosc( nawigacja[k] )}</output>
										</span>
										<input
											type="range"
											min={min}
											max={max}
											step={krok}
											value={nawigacja[k]}
											onInput={( e ) => zmien( k, Number( e.currentTarget.value ) )}
										/>
										{konce && (
											<span class="kanwa3d-suwak-konce">
												<span>{konce[0]}</span>
												<span>{konce[1]}</span>
											</span>
										)}
									</label>
								);
							} ),
						},
						{
							id: "kanwa3d-widoki",
							open: widokiOtwarte,
							class: "kanwa3d-widoki",
							content: (
								<>
									{NAZWY_OSI_WIDOKOW.map( ( os ) => (
										<button
											key={os}
											type="button"
											class="kanwa3d-przycisk"
											style={stylWidoku( os )}
											title={opisWidoku( os, zTylu )}
											onClick={() => pokazWidok( os )}
										>
											⊥{os}
										</button>
									) )}
									<button
										type="button"
										class="kanwa3d-przycisk kanwa3d-przelacznik-strony"
										aria-pressed={zTylu}
										title="Patrz na płaszczyzny z drugiej strony (przód ⇄ tył)"
										onClick={odwrocStrone}
									>
										{zTylu ? "tył" : "przód"}
									</button>
									<button
										type="button"
										class="kanwa3d-przycisk"
										aria-pressed={siatka}
										title={siatka ? "Ukryj siatkę na płaszczyźnie XY (z = 0)" : "Pokaż siatkę na płaszczyźnie XY (z = 0)"}
										onClick={() => setSiatka( ( s ) => !s )}
									>
										siatka XY
									</button>
								</>
							),
						},
					]}
					onResize={zmienPanel}
					body={
						<div ref={scenaEl} class="kanwa3d-scena">
							<canvas ref={plotno} class="kanwa3d-plotno" />
							<canvas ref={napisy} class="kanwa3d-plotno kanwa3d-napisy" />

							{!panelOtwarty && (
								<div class="kanwa3d-przyciski kanwa3d-przyciski-panel">
									<button type="button" class="kanwa3d-przycisk" title="Pokaż panel" aria-label="Pokaż panel" onClick={() => setPanelOtwarty( true )}>
										»
									</button>
								</div>
							)}
							<div class="kanwa3d-przyciski kanwa3d-przyciski-ekran">
								<button
									type="button"
									class="kanwa3d-przycisk"
									title={pelnyEkran ? "Wyjdź z pełnego ekranu" : "Pełny ekran"}
									aria-label={pelnyEkran ? "Wyjdź z pełnego ekranu" : "Pełny ekran"}
									onClick={przelaczPelnyEkran}
								>
									<svg viewBox="0 0 20 20" aria-hidden="true">
										<path d={pelnyEkran ? IKONA_WYJDZ : IKONA_PELNY} />
									</svg>
								</button>
							</div>
						</div>
					}
				/>
		);
	},
);
