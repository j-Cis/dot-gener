// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/BlokadyBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { KluczBrylyPlatonskiej } from "@/projects/site/mods/d3/geom/bryly-platonskie.ts";
import { type Blokada, BLOKADY, czyBlokada, czyNazwaOsi, NAZWY_OSI, OSIE, plaszczyzna, rownaniePlaszczyzny, rozbierzBlokade } from "@/projects/site/mods/d3/geom/osie.ts";
import { czyRodzajWezla, RODZAJE_WEZLOW } from "@/projects/site/mods/d3/geom/wezly.ts";
import type { WynikBlokady } from "@/projects/site/mods/d3/items/bryly-platonskie/blokada.ts";
import { NAZWY_RODZAJOW } from "@/projects/site/mods/d3/items/bryly-platonskie/dane.ts";
import type { StanBryly } from "@/projects/site/mods/d3/items/bryly-platonskie/stan.ts";
import { blokada2, kandydaci, type Kontekst, pierwszyMozliwy, type Uklad } from "@/projects/site/mods/d3/items/bryly-platonskie/uklad.ts";

/**
 * Panel blokad jednej bryły. Każda linia ma dwa menu: najpierw rodzaj węzła (wierzchołek, połowa krawędzi, środek
 * ściany, czubek wysokości), potem miejsce. 1. blokada kładzie węzeł na końcu „+” osi — ta oś staje się osią obrotu.
 * 2. blokada kładzie inny węzeł (nie leżący na osi 1. blokady) na osi albo w płaszczyźnie; opcje niemożliwe są
 * wyłączone, a gdy możliwych ułożeń jest kilka — wybiera się je z listy.
 */
interface Props {
	readonly klucz: KluczBrylyPlatonskiej;
	readonly stan: StanBryly;
	readonly kontekst: Kontekst;
	readonly uklad: Uklad;
	readonly zmien: ( zmiana: Partial<StanBryly> ) => void;
}

/** Kąt do wyświetlenia: jedno miejsce po przecinku, bez „−0.0”. */
const stopnie = ( v: number ): string => `${( Math.round( v * 10 ) / 10 + 0 ).toFixed( 1 )}°`;

/** „ułożenie / ułożenia / ułożeń” zależnie od liczby. */
function ulozen( n: number ): string {
	if ( n === 1 ) return "ułożenie";
	const j = n % 10, d = n % 100;
	return j >= 2 && j <= 4 && ( d < 12 || d > 14 ) ? "ułożenia" : "ułożeń";
}

export default function BlokadyBryly( { klucz, stan, kontekst, uklad, zmien }: Props ) {
	const [ rodzaj1, os1 ] = stan.pierwszy;
	const [ rodzaj2, blokada ] = stan.drugi;
	const wyniki = new Map<Blokada, WynikBlokady>( BLOKADY.map( ( b ) => [ b, blokada2( kontekst, rodzaj2, b ) ] ) );
	const wynik = ( b: Blokada ): WynikBlokady => wyniki.get( b ) ?? [ "niemozliwa" ];
	const osie = NAZWY_OSI.filter( ( n ) => wynik( n )[0] === "warianty" ).length;
	const plaszczyzny = NAZWY_OSI.filter( ( n ) => wynik( plaszczyzna( n ) )[0] !== "niemozliwa" ).length;

	const opcja = ( b: Blokada ) => {
		const [ rodzaj, os ] = rozbierzBlokade( b );
		const w = wynik( b );
		const nazwa = rodzaj === "os" ? `oś ${os}` : `${b}: ${rownaniePlaszczyzny( os )}`;
		const dopisek = b === os1
			? " — oś 1. blokady"
			: w[0] === "niemozliwa"
			? " — niemożliwe"
			: w[0] === "zawsze"
			? " — przy każdym obrocie"
			: w[1].length > 1
			? ` — ${w[1].length} ${ulozen( w[1].length )}`
			: "";
		return <option key={b} value={b} disabled={w[0] === "niemozliwa"}>{nazwa}{dopisek}</option>;
	};

	const w2 = uklad.wynik2;
	return (
		<>
			<div class="kanwa3d-blokada">
				<span title="1. blokada: węzeł na końcu „+” osi — ta oś staje się osią obrotu bryły">1.</span>
				<select
					aria-label="1. blokada: rodzaj węzła"
					value={rodzaj1}
					onChange={( e ) => {
						const v = e.currentTarget.value;
						if ( czyRodzajWezla( v ) ) zmien( { pierwszy: [ v, os1 ], wariant: 0 } );
					}}
				>
					{RODZAJE_WEZLOW.map( ( r ) => <option key={r} value={r} disabled={!pierwszyMozliwy( klucz, stan, r )}>{NAZWY_RODZAJOW[r]}</option> )}
				</select>
				<select
					aria-label="1. blokada: oś"
					value={os1}
					onChange={( e ) => {
						const v = e.currentTarget.value;
						if ( czyNazwaOsi( v ) ) zmien( { pierwszy: [ rodzaj1, v ], wariant: 0 } );
					}}
				>
					{NAZWY_OSI.map( ( n ) => <option key={n} value={n}>oś {n} [{OSIE[n].join( ", " )}]</option> )}
				</select>
			</div>
			{!kontekst.pierwszyMozliwy && <div class="kanwa3d-opis kanwa3d-uwaga">Ten węzeł nie istnieje albo leży w środku bryły — użyto wierzchołka.</div>}

			<div class="kanwa3d-blokada">
				<span title="2. blokada: inny węzeł (nie na osi 1. blokady) na osi albo w płaszczyźnie">2.</span>
				<select
					aria-label="2. blokada: rodzaj węzła"
					value={rodzaj2}
					onChange={( e ) => {
						const v = e.currentTarget.value;
						if ( czyRodzajWezla( v ) ) zmien( { drugi: [ v, blokada ], wariant: 0 } );
					}}
				>
					{RODZAJE_WEZLOW.map( ( r ) => <option key={r} value={r} disabled={kandydaci( kontekst, r ).length === 0}>{NAZWY_RODZAJOW[r]}</option> )}
				</select>
				<select
					aria-label="2. blokada: oś albo płaszczyzna"
					value={blokada ?? ""}
					onChange={( e ) => {
						const v = e.currentTarget.value;
						if ( v === "" || czyBlokada( v ) ) zmien( { drugi: [ rodzaj2, v === "" ? null : v ], wariant: 0 } );
					}}
				>
					<option value="">— obrót suwakiem</option>
					<optgroup label="na osi">{NAZWY_OSI.map( opcja )}</optgroup>
					<optgroup label="w płaszczyźnie">{NAZWY_OSI.map( ( n ) => opcja( plaszczyzna( n ) ) )}</optgroup>
				</select>
			</div>
			<div class="kanwa3d-opis">dostępne: osie {osie}/12 · płaszczyzny {plaszczyzny}/13</div>

			{w2 !== null && w2[0] === "warianty" && w2[1].length > 1 && (
				<label class="kanwa3d-pole">
					<span>Ułożenie</span>
					<select value={String( uklad.wariant )} onChange={( e ) => zmien( { wariant: Number( e.currentTarget.value ) } )}>
						{w2[1].map( ( [ kat ], i ) => <option key={i} value={String( i )}>{i + 1} z {w2[1].length}: obrót {stopnie( kat )}</option> )}
					</select>
				</label>
			)}
			{w2 !== null && w2[0] === "warianty" && w2[1].length === 1 && <div class="kanwa3d-opis">jedno ułożenie: obrót {stopnie( w2[1][0]?.[0] ?? 0 )}</div>}
			{w2 !== null && w2[0] === "zawsze" && <div class="kanwa3d-opis">Węzeł leży w tej płaszczyźnie przy każdym obrocie — obrót ustala suwak.</div>}
			{w2 !== null && w2[0] === "niemozliwa" && <div class="kanwa3d-opis kanwa3d-uwaga">Przy obecnych ustawieniach niemożliwe — obrót ustala suwak.</div>}
			{uklad.suwak && (
				<label class="kanwa3d-pole">
					<span>Obrót wokół osi {os1}</span>
					<input type="range" min={-180} max={180} step={1} value={stan.obrot} onInput={( e ) => zmien( { obrot: Number( e.currentTarget.value ) } )} />
					<output>{stan.obrot}°</output>
				</label>
			)}
		</>
	);
}
