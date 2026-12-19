// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/PodzialBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { opisS } from "@/projects/site/mods/d3/geom/bryly-platonskie.ts";
import { bokPiramidy, type PodstawaPiramidy, podstawaPiramidy, wysokoscForemna, wysokoscZBoku } from "@/projects/site/mods/d3/geom/piramida.ts";
import { czyPodzial, PODZIALY } from "@/projects/site/mods/d3/geom/podzial-scian.ts";
import type { Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import { dlugosc } from "@/projects/site/mods/d3/geom/wektor3.ts";
import { wezly } from "@/projects/site/mods/d3/geom/wezly.ts";
import { KROK_WYSOKOSCI, MAKS_WYSOKOSCI, NAZWY_MIAR, NAZWY_PODZIALOW } from "@/projects/site/mods/d3/items/bryly-platonskie/dane.ts";
import { MIARY_SUWAKA, type StanBryly } from "@/projects/site/mods/d3/items/bryly-platonskie/stan.ts";
import type { Kontekst } from "@/projects/site/mods/d3/items/bryly-platonskie/uklad.ts";

/**
 * Panel podziału ścian jednej bryły: sposób podziału, przełącznik wypukła / wklęsła, wybór, co ustawia suwak
 * (wysokość czubka albo długość boku piramidy), suwak i przycisk piramidy foremnej (wszystkie jej krawędzie równe).
 * Wypukła i wklęsła mają osobne wartości — przełącznik zmienia, którą z nich pokazuje i ustawia suwak.
 * Wszystkie długości są w długościach krawędzi bryły bazowej (a); wysokość od 0 do MAKS_WYSOKOSCI.
 */
interface Props {
	readonly stan: StanBryly;
	readonly kontekst: Kontekst;
	/** Geometria po podziale — do opisu S. */
	readonly geometria: Wieloscian;
	readonly zmien: ( zmiana: Partial<StanBryly> ) => void;
}

/** Liczba kroków suwaka na jedną długość krawędzi; siatka suwaka to wielokrotności 1 / KROKOW. */
const KROKOW = Math.round( 1 / KROK_WYSOKOSCI );
const wDol = ( x: number ): number => Math.floor( x * KROKOW ) / KROKOW;
const wGore = ( x: number ): number => Math.ceil( x * KROKOW ) / KROKOW;

/** Podstawa piramidy przeliczona na długości krawędzi bryły bazowej. */
const wDlugosciachKrawedzi = ( [ promien, bokPodstawy ]: PodstawaPiramidy, a: number ): PodstawaPiramidy => [ promien / a, bokPodstawy / a ];

export default function PodzialBryly( { stan, kontekst, geometria, zmien }: Props ) {
	const a = kontekst.krawedz;
	const wysokosc = stan.wklesla ? stan.wysokosci[1] : stan.wysokosci[0];
	const ustawWysokosc = ( h: number ) => zmien( { wysokosci: stan.wklesla ? [ stan.wysokosci[0], h ] : [ h, stan.wysokosci[1] ] } );
	/** Odległość środka ściany od środka bryły (promień kuli wpisanej), w długościach krawędzi. */
	const doSrodka = dlugosc( wezly( kontekst.bryla, "srodek", null )[0] ?? [ 0, 0, 0 ] ) / a;
	/** Podstawa piramidy w długościach krawędzi albo null, gdy ściany nie są dzielone. */
	const podstawa: PodstawaPiramidy | null = stan.podzial === null ? null : wDlugosciachKrawedzi( podstawaPiramidy( kontekst.bryla, stan.podzial ), a );
	const bok = podstawa === null ? 0 : bokPiramidy( wysokosc, podstawa );
	const foremna = podstawa === null ? 0 : wysokoscForemna( podstawa );
	const naBoku = stan.miara === "bok";
	// suwak długości boku: od promienia podstawy (wysokość 0) do boku przy największej wysokości, na siatce kroku
	const [ min, max ] = naBoku && podstawa !== null ? [ wDol( podstawa[0] ), wGore( bokPiramidy( MAKS_WYSOKOSCI, podstawa ) ) ] : [ 0, MAKS_WYSOKOSCI ];
	return (
		<>
			<label class="kanwa3d-pole">
				<span>Podział ścian</span>
				<select
					value={stan.podzial ?? ""}
					onChange={( e ) => {
						const v = e.currentTarget.value;
						if ( v === "" || czyPodzial( v ) ) zmien( { podzial: v === "" ? null : v } );
					}}
				>
					<option value="">bez podziału</option>
					{PODZIALY.map( ( p ) => <option key={p} value={p}>{NAZWY_PODZIALOW[p]}</option> )}
				</select>
			</label>
			{podstawa !== null && (
				<>
					<div class="kanwa3d-wybor" role="group" aria-label="Kierunek wysokości">
						<button type="button" class="kanwa3d-przycisk" aria-pressed={!stan.wklesla} onClick={() => zmien( { wklesla: false } )}>wypukła</button>
						<button type="button" class="kanwa3d-przycisk" aria-pressed={stan.wklesla} onClick={() => zmien( { wklesla: true } )}>wklęsła</button>
					</div>
					<div class="kanwa3d-wybor" role="group" aria-label="Co ustawia suwak">
						{MIARY_SUWAKA.map( ( m ) => (
							<button key={m} type="button" class="kanwa3d-przycisk" aria-pressed={stan.miara === m} onClick={() => zmien( { miara: m } )}>{NAZWY_MIAR[m]}</button>
						) )}
					</div>
					<label class="kanwa3d-pole">
						<span>{naBoku ? "Długość boku" : "Wysokość"}</span>
						<input
							type="range"
							min={min}
							max={max}
							step={KROK_WYSOKOSCI}
							value={naBoku ? bok : wysokosc}
							onInput={( e ) => {
								const v = Number( e.currentTarget.value );
								ustawWysokosc( naBoku ? Math.min( MAKS_WYSOKOSCI, wysokoscZBoku( v, podstawa ) ) : v );
							}}
						/>
						<output>{( naBoku ? bok : wysokosc ).toFixed( 2 )}·a</output>
					</label>
					<div class="kanwa3d-wybor">
						<button
							type="button"
							class="kanwa3d-przycisk"
							aria-pressed={Math.abs( wysokosc - foremna ) < 1e-6}
							title={`Piramida foremna: długość boku = bok podstawy = ${podstawa[1].toFixed( 3 )}·a, wysokość ${foremna.toFixed( 3 )}·a`}
							onClick={() => ustawWysokosc( foremna )}
						>
							foremna — wszystkie boki równe
						</button>
					</div>
					<div class="kanwa3d-opis">
						wysokość {wysokosc.toFixed( 3 )}·a · długość boku {bok.toFixed( 3 )}·a · bok podstawy {podstawa[1].toFixed( 3 )}·a
					</div>
					<div class="kanwa3d-opis">
						a = {a.toFixed( 3 )} — krawędź bryły bazowej
						{stan.wklesla && `; czubki mijają środek bryły przy ${doSrodka.toFixed( 3 )}·a`}
					</div>
					<div class="kanwa3d-opis">po podziale — {opisS( geometria )}</div>
				</>
			)}
		</>
	);
}
