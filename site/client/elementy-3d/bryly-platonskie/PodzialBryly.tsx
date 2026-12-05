// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/PodzialBryly.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { opisS } from "@/site/common/geom3d/bryly-platonskie.ts";
import { czyPodzial, PODZIALY } from "@/site/common/geom3d/podzial-scian.ts";
import type { Wieloscian } from "@/site/common/geom3d/wieloscian-wypukly.ts";
import { dlugosc } from "@/site/common/geom3d/wektor3.ts";
import { wezly } from "@/site/common/geom3d/wezly.ts";
import { KROK_WYSOKOSCI, MAKS_WYSOKOSCI, NAZWY_PODZIALOW } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import type { StanBryly } from "@/site/client/elementy-3d/bryly-platonskie/stan.ts";
import type { Kontekst } from "@/site/client/elementy-3d/bryly-platonskie/uklad.ts";

/**
 * Panel podziału ścian jednej bryły: sposób podziału, przełącznik wypukła / wklęsła i suwak wysokości czubków.
 * Wypukła i wklęsła mają osobne wartości — przełącznik zmienia, którą z nich pokazuje i ustawia suwak.
 * Wysokość jest w długościach krawędzi bryły bazowej (a), od 0 do MAKS_WYSOKOSCI.
 */
interface Props {
	readonly stan: StanBryly;
	readonly kontekst: Kontekst;
	/** Geometria po podziale — do opisu S. */
	readonly geometria: Wieloscian;
	readonly zmien: ( zmiana: Partial<StanBryly> ) => void;
}

export default function PodzialBryly( { stan, kontekst, geometria, zmien }: Props ) {
	const a = kontekst.krawedz;
	const wysokosc = stan.wklesla ? stan.wysokosci[1] : stan.wysokosci[0];
	/** Odległość środka ściany od środka bryły (promień kuli wpisanej), w długościach krawędzi. */
	const doSrodka = dlugosc( wezly( kontekst.bryla, "srodek", null )[0] ?? [ 0, 0, 0 ] ) / a;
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
			{stan.podzial !== null && (
				<>
					<div class="kanwa3d-wybor" role="group" aria-label="Kierunek wysokości">
						<button type="button" class="kanwa3d-przycisk" aria-pressed={!stan.wklesla} onClick={() => zmien( { wklesla: false } )}>wypukła</button>
						<button type="button" class="kanwa3d-przycisk" aria-pressed={stan.wklesla} onClick={() => zmien( { wklesla: true } )}>wklęsła</button>
					</div>
					<label class="kanwa3d-pole">
						<span>Wysokość {stan.wklesla ? "wklęsła" : "wypukła"}</span>
						<input
							type="range"
							min={0}
							max={MAKS_WYSOKOSCI}
							step={KROK_WYSOKOSCI}
							value={wysokosc}
							onInput={( e ) => {
								const v = Number( e.currentTarget.value );
								zmien( { wysokosci: stan.wklesla ? [ stan.wysokosci[0], v ] : [ v, stan.wysokosci[1] ] } );
							}}
						/>
						<output>{wysokosc.toFixed( 2 )}·a</output>
					</label>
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
