// @project-metadata
// Path: site/client/Kanwa3D.island.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useRef, useState } from "preact/hooks";
import { island } from "@/web/island.ts";
import { DZIEDZINA_DOMYSLNA } from "@/site/client/scena-3d/dziedzina.ts";
import { type Nawigacja3D, NAWIGACJA_DOMYSLNA, type Widok, WIDOKI, ZAKRESY } from "@/site/client/scena-3d/nawigacja.ts";
import { type Scena3D, utworzScene } from "@/site/client/scena-3d/scena.ts";
import { USTAWIENIA_DOMYSLNE } from "@/site/client/scena-3d/ustawienia.ts";

/**
 * Wyspa do eksperymentów z kanwą 3D: panel ustawień (na razie pusty), scena i pasek suwaków nawigacji pod nią.
 * Widok zmienia się tylko suwakami (OBRÓT, ODCHYLENIE, ROTACJA, ZOOM, RZUT) i przyciskami nad sceną;
 * kursor na scenie niczego nie zmienia, a kółko myszy przewija stronę.
 */

/** Długość CSS wysokości wyspy. */
export type Dlugosc3D = `${number}${"rem" | "em" | "px" | "vh"}`;

export interface Kanwa3DProps {
	/** Wysokość całej wyspy (z paskiem suwaków). Domyślnie "70vh". */
	height?: Dlugosc3D;
	/** Początkowa szerokość panelu w pikselach. Domyślnie 320, jak w Desmos. */
	panelWidth?: number;
}

const MIN_PANEL = 200;
/** Panel zajmuje najwyżej taką część szerokości wyspy. */
const MAX_PANEL = 0.6;

const stopnie = ( v: number ): string => `${Math.round( v * 10 ) / 10}°`;

/** Suwak nawigacji: [klucz, napis, wartość do wyświetlenia, opcjonalne napisy na końcach]. */
type Suwak = readonly [ klucz: keyof Nawigacja3D, napis: string, wartosc: ( v: number ) => string, konce?: readonly [ poczatek: string, koniec: string ] ];

const SUWAKI: readonly Suwak[] = [
	[ "obrot", "OBRÓT", stopnie ],
	[ "odchylenie", "ODCHYLENIE", stopnie ],
	[ "rotacja", "ROTACJA", stopnie ],
	[ "zoom", "ZOOM", ( z ) => `×${( 2 ** z ).toFixed( 2 )}` ],
	[ "rzut", "RZUT", ( p ) => p.toFixed( 2 ), [ "równoległy", "perspektywiczny" ] ],
];

/** Opisy przycisków szybkich widoków. */
const OPISY: { readonly [W in Widok]: string } = {
	"ISOMETR.": "Rzut izometryczny: widok wzdłuż przekątnej [1, −1, 1]",
	XY: "Widok z góry na płaszczyznę XY",
	XZ: "Widok z przodu na płaszczyznę XZ",
	YZ: "Widok z boku na płaszczyznę YZ",
	"x+y+z=0": "Widok prostopadły do płaszczyzny x + y + z = 0 (wzdłuż normalnej [1, 1, 1])",
};

const WIDOKI_KOLEJNO = Object.keys( WIDOKI ) as Widok[];

export default island(
	import.meta.url,
	function Kanwa3D( { height = "70vh", panelWidth = 320 }: Kanwa3DProps ) {
		const wyspa = useRef<HTMLDivElement>( null );
		const scenaEl = useRef<HTMLDivElement>( null );
		const plotno = useRef<HTMLCanvasElement>( null );
		const napisy = useRef<HTMLCanvasElement>( null );
		const scena = useRef<Scena3D | null>( null );
		const raf = useRef<number | null>( null );
		const uchwyt = useRef<{ id: number; x: number; szerokosc: number } | null>( null );
		const [ nawigacja, setNawigacja ] = useState<Nawigacja3D>( NAWIGACJA_DOMYSLNA );
		const [ panel, setPanel ] = useState( panelWidth );
		const [ panelOtwarty, setPanelOtwarty ] = useState( true );
		/** Nawigacja z ostatniego renderu — dla klatki rysowanej poza renderem (ResizeObserver, rAF). */
		const nawigacjaTeraz = useRef( nawigacja );
		nawigacjaTeraz.current = nawigacja;

		const rysuj = () => {
			raf.current = null;
			scena.current?.rysuj( { nawigacja: nawigacjaTeraz.current, dziedzina: DZIEDZINA_DOMYSLNA, ustawienia: USTAWIENIA_DOMYSLNE } );
		};

		useEffect( () => {
			const el = scenaEl.current, p = plotno.current, n = napisy.current;
			if ( !el || !p || !n ) return;
			const s = utworzScene( p, n );
			scena.current = s;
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

		// nowa klatka po każdej zmianie nawigacji
		useEffect( () => {
			if ( raf.current === null ) raf.current = requestAnimationFrame( rysuj );
		}, [ nawigacja ] );

		const zmien = ( k: keyof Nawigacja3D, v: number ) => {
			const [ min, max ] = ZAKRESY[k];
			setNawigacja( ( n ) => ( { ...n, [k]: Math.min( max, Math.max( min, v ) ) } ) );
		};
		const pokazWidok = ( w: Widok ) => {
			const [ obrot, odchylenie ] = WIDOKI[w];
			setNawigacja( ( n ) => ( { ...n, obrot, odchylenie, rotacja: 0 } ) );
		};

		// uchwyt między panelem a sceną: zmiana szerokości panelu
		const uchwytDown = ( e: PointerEvent ) => {
			if ( e.currentTarget instanceof HTMLElement ) e.currentTarget.setPointerCapture( e.pointerId );
			uchwyt.current = { id: e.pointerId, x: e.clientX, szerokosc: panel };
		};
		const uchwytMove = ( e: PointerEvent ) => {
			const u = uchwyt.current;
			if ( u === null || u.id !== e.pointerId ) return;
			const max = ( wyspa.current?.clientWidth ?? 0 ) * MAX_PANEL;
			setPanel( Math.round( Math.max( MIN_PANEL, Math.min( max, u.szerokosc + e.clientX - u.x ) ) ) );
		};
		const uchwytUp = () => {
			uchwyt.current = null;
		};

		return (
			<div ref={wyspa} class="kanwa3d" style={`height: ${height}; --kanwa3d-panel: ${panel}px`}>
				<div class="kanwa3d-gora">
					{panelOtwarty && (
						<>
							<aside class="kanwa3d-panel" aria-label="Ustawienia sceny 3D">
								<header class="kanwa3d-panel-naglowek">
									<span>Ustawienia</span>
									<button type="button" class="kanwa3d-przycisk" title="Ukryj panel" aria-label="Ukryj panel" onClick={() => setPanelOtwarty( false )}>
										«
									</button>
								</header>
								<div class="kanwa3d-panel-tresc">
									<p class="kanwa3d-pusto">Tu będą ustawienia i suwaki.</p>
								</div>
							</aside>
							<div
								class="kanwa3d-uchwyt"
								role="separator"
								aria-orientation="vertical"
								aria-label="Szerokość panelu"
								onPointerDown={uchwytDown}
								onPointerMove={uchwytMove}
								onPointerUp={uchwytUp}
								onPointerCancel={uchwytUp}
							/>
						</>
					)}
					<div ref={scenaEl} class="kanwa3d-scena">
						<canvas ref={plotno} class="kanwa3d-plotno" />
						<canvas ref={napisy} class="kanwa3d-plotno kanwa3d-napisy" />

						<div class="kanwa3d-przyciski kanwa3d-przyciski-widok">
							{!panelOtwarty && (
								<button type="button" class="kanwa3d-przycisk" title="Pokaż panel" aria-label="Pokaż panel" onClick={() => setPanelOtwarty( true )}>
									»
								</button>
							)}
							{WIDOKI_KOLEJNO.map( ( w ) => <button key={w} type="button" class="kanwa3d-przycisk" title={OPISY[w]} onClick={() => pokazWidok( w )}>{w}</button> )}
						</div>
						<div class="kanwa3d-przyciski kanwa3d-przyciski-zoom">
							<button type="button" class="kanwa3d-przycisk" title="Przybliż ×2" aria-label="Przybliż" onClick={() => zmien( "zoom", nawigacja.zoom + 1 )}>
								+
							</button>
							<button type="button" class="kanwa3d-przycisk" title="Oddal ×2" aria-label="Oddal" onClick={() => zmien( "zoom", nawigacja.zoom - 1 )}>
								−
							</button>
							<button
								type="button"
								class="kanwa3d-przycisk"
								title="Powiększenie ×1"
								aria-label="Powiększenie ×1"
								onClick={() => zmien( "zoom", NAWIGACJA_DOMYSLNA.zoom )}
							>
								⌂
							</button>
						</div>
					</div>
				</div>

				<div class="kanwa3d-suwaki" role="group" aria-label="Nawigacja sceny 3D">
					{SUWAKI.map( ( [ k, napis, wartosc, konce ] ) => {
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
					} )}
				</div>
			</div>
		);
	},
);
