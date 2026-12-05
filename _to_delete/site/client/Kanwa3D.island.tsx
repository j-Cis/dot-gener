// @project-metadata
// Path: site/client/Kanwa3D.island.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useRef, useState } from "preact/hooks";
import { island } from "@/web/island.ts";
import { useObrot3D } from "@/site/client/hooks/obrot-3d.ts";
import { type Dziedzina, DZIEDZINA_DOMYSLNA, KROK_KOLKA, KROK_PRZYCISKU, skaluj } from "@/site/client/scena-3d/dziedzina.ts";
import { orientacjaDomyslna, orientacjaXY } from "@/site/client/scena-3d/orientacja.ts";
import { type Scena3D, utworzScene } from "@/site/client/scena-3d/scena.ts";
import { type Ustawienia3D, USTAWIENIA_DOMYSLNE } from "@/site/client/scena-3d/ustawienia.ts";

/**
 * Wyspa do eksperymentów z kanwą 3D, wzorowana na kalkulatorze Desmos 3D: panel z ustawieniami (na razie pusty —
 * suwaki dojdą później) i scena. Scenę obraca się przeciąganiem, przybliża kółkiem z Ctrl (⌘) albo gestem
 * szczypania na gładziku; przyciski nad sceną ustawiają widok.
 *
 * Kółko bez Ctrl przewija stronę, jak w osadzonym kalkulatorze Desmos („cooperative gestures”) — wyspa jest częścią
 * strony i nie może przejmować jej przewijania.
 */

/** Długość CSS wysokości wyspy. */
export type Dlugosc3D = `${number}${"rem" | "em" | "px" | "vh"}`;

export interface Kanwa3DProps {
	/** Wysokość całej wyspy. Domyślnie "70vh". */
	height?: Dlugosc3D;
	/** Początkowa szerokość panelu w pikselach. Domyślnie 320, jak w Desmos. */
	panelWidth?: number;
}

const MIN_PANEL = 200;
/** Panel zajmuje najwyżej taką część szerokości wyspy. */
const MAX_PANEL = 0.6;

export default island(
	import.meta.url,
	function Kanwa3D( { height = "70vh", panelWidth = 320 }: Kanwa3DProps ) {
		const wyspa = useRef<HTMLDivElement>( null );
		const scenaEl = useRef<HTMLDivElement>( null );
		const plotno = useRef<HTMLCanvasElement>( null );
		const napisy = useRef<HTMLCanvasElement>( null );
		const scena = useRef<Scena3D | null>( null );
		const dziedzina = useRef<Dziedzina>( DZIEDZINA_DOMYSLNA );
		const ustawienia = useRef<Ustawienia3D>( USTAWIENIA_DOMYSLNE );
		const raf = useRef<number | null>( null );
		const uchwyt = useRef<{ id: number; x: number; szerokosc: number } | null>( null );
		const [ panel, setPanel ] = useState( panelWidth );
		const [ panelOtwarty, setPanelOtwarty ] = useState( true );

		const rysuj = () => {
			raf.current = null;
			scena.current?.rysuj( { obrot: o.obrot.current, dziedzina: dziedzina.current, ustawienia: ustawienia.current } );
		};
		const zaplanuj = () => {
			if ( raf.current === null ) raf.current = requestAnimationFrame( rysuj );
		};

		const o = useObrot3D( { element: scenaEl, perspektywa: () => ustawienia.current.perspektywa, zmiana: zaplanuj } );

		const ustawDziedzine = ( d: Dziedzina ) => {
			dziedzina.current = d;
			zaplanuj();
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
				o.zatrzymaj();
				if ( raf.current !== null ) cancelAnimationFrame( raf.current );
				s.zwolnij();
				scena.current = null;
			};
		}, [] );

		const onWheel = ( e: WheelEvent ) => {
			if ( !( e.ctrlKey || e.metaKey ) || e.deltaY === 0 ) return; // bez Ctrl przewija stronę
			e.preventDefault();
			ustawDziedzine( skaluj( dziedzina.current, e.deltaY < 0 ? 1 / KROK_KOLKA : KROK_KOLKA ) );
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

		/** Przyciski nad sceną nie mogą zaczynać obracania. */
		const bezObrotu = ( e: PointerEvent ) => e.stopPropagation();

		return (
			<div ref={wyspa} class="kanwa3d" style={`height: ${height}; --kanwa3d-panel: ${panel}px`}>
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
				<div
					ref={scenaEl}
					class="kanwa3d-scena"
					onPointerDown={o.handlers.onPointerDown}
					onPointerMove={o.handlers.onPointerMove}
					onPointerUp={o.handlers.onPointerUp}
					onPointerCancel={o.handlers.onPointerCancel}
					onWheel={onWheel}
				>
					<canvas ref={plotno} class="kanwa3d-plotno" />
					<canvas ref={napisy} class="kanwa3d-plotno kanwa3d-napisy" />

					<div class="kanwa3d-przyciski kanwa3d-przyciski-widok" onPointerDown={bezObrotu}>
						{!panelOtwarty && (
							<button type="button" class="kanwa3d-przycisk" title="Pokaż panel" aria-label="Pokaż panel" onClick={() => setPanelOtwarty( true )}>
								»
							</button>
						)}
						<button type="button" class="kanwa3d-przycisk" title="Domyślna orientacja" onClick={() => o.ustaw( orientacjaDomyslna() )}>3D</button>
						<button type="button" class="kanwa3d-przycisk" title="Widok z góry na płaszczyznę XY" onClick={() => o.ustaw( orientacjaXY() )}>XY</button>
					</div>
					<div class="kanwa3d-przyciski kanwa3d-przyciski-zoom" onPointerDown={bezObrotu}>
						<button
							type="button"
							class="kanwa3d-przycisk"
							title="Przybliż"
							aria-label="Przybliż"
							onClick={() => ustawDziedzine( skaluj( dziedzina.current, 1 / KROK_PRZYCISKU ) )}
						>
							+
						</button>
						<button
							type="button"
							class="kanwa3d-przycisk"
							title="Oddal"
							aria-label="Oddal"
							onClick={() => ustawDziedzine( skaluj( dziedzina.current, KROK_PRZYCISKU ) )}
						>
							−
						</button>
						<button
							type="button"
							class="kanwa3d-przycisk"
							title="Domyślny zakres"
							aria-label="Domyślny zakres"
							onClick={() => ustawDziedzine( DZIEDZINA_DOMYSLNA )}
						>
							⌂
						</button>
					</div>
				</div>
			</div>
		);
	},
);
