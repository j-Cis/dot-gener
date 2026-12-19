// @project-metadata
// Path: code/elementy-3d/punkty/WyborPunktow.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaPunktu, NAZWY_PUNKTOW, PUNKTY_SZESCIANU } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { GRUPY_PUNKTOW, WIELKOSC_PUNKTU } from "@/projects/site/mods/d3/items/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";
import { opisPunktu } from "@/projects/site/mods/d3/items/punkty/zapis.ts";

/**
 * Menu punktów: nazwy na scenie (wł./wył.), wielkość kul i grupy punktów z projects/GRID3D/ŹRÓDŁO_NAZW.html. Każdy punkt to znacznik
 * w swoim kolorze — kliknięcie pokazuje go albo chowa; niewybrane są przygaszone. Przy grupie przyciski
 * „wszystkie” / „żadne”, a po najechaniu na znacznik — jego współrzędne.
 */
interface Props {
	readonly wybrane: ReadonlySet<NazwaPunktu>;
	readonly przelacz: ( n: NazwaPunktu ) => void;
	readonly ustawPunkty: ( lista: readonly NazwaPunktu[], pokaz: boolean ) => void;
	readonly nazwy: boolean;
	readonly ustawNazwy: ( v: boolean ) => void;
	readonly wielkosc: number;
	readonly ustawWielkosc: ( v: number ) => void;
}

export default function WyborPunktow( { wybrane, przelacz, ustawPunkty, nazwy, ustawNazwy, wielkosc, ustawWielkosc }: Props ) {
	const [ , min, max, krok ] = WIELKOSC_PUNKTU;
	return (
		<>
			<label class="kanwa3d-przelacznik">
				<input type="checkbox" checked={nazwy} onChange={( e ) => ustawNazwy( e.currentTarget.checked )} />
				<span>nazwy punktów na scenie</span>
			</label>
			<label class="kanwa3d-pole">
				<span>Wielkość</span>
				<input type="range" min={min} max={max} step={krok} value={wielkosc} onInput={( e ) => ustawWielkosc( Number( e.currentTarget.value ) )} />
				<output>{wielkosc.toFixed( 2 )}</output>
			</label>
			<div class="kanwa3d-wybor">
				<button type="button" class="kanwa3d-przycisk" onClick={() => ustawPunkty( NAZWY_PUNKTOW, true )}>pokaż wszystkie</button>
				<button type="button" class="kanwa3d-przycisk" onClick={() => ustawPunkty( NAZWY_PUNKTOW, false )}>ukryj wszystkie</button>
			</div>
			<div class="kanwa3d-opis">pokazane: {wybrane.size} z {NAZWY_PUNKTOW.length}</div>
			{GRUPY_PUNKTOW.map( ( [ tytul, punkty ] ) => (
				<div key={tytul} class="kanwa3d-grupa">
					<div class="kanwa3d-grupa-naglowek">
						<span>
							{tytul} <span class="kanwa3d-opis">({punkty.filter( ( n ) => wybrane.has( n ) ).length}/{punkty.length})</span>
						</span>
						<button type="button" class="kanwa3d-przycisk" title="Pokaż całą grupę" onClick={() => ustawPunkty( punkty, true )}>wszystkie</button>
						<button type="button" class="kanwa3d-przycisk" title="Ukryj całą grupę" onClick={() => ustawPunkty( punkty, false )}>żadne</button>
					</div>
					<div class="kanwa3d-znaczniki">
						{punkty.map( ( n ) => {
							const [ tlo, tekst ] = KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
							return (
								<button
									key={n}
									type="button"
									class="kanwa3d-znacznik"
									aria-pressed={wybrane.has( n )}
									style={`background: ${tlo}; color: ${tekst}`}
									title={opisPunktu( n )}
									onClick={() => przelacz( n )}
								>
									{n}
								</button>
							);
						} )}
					</div>
				</div>
			) )}
		</>
	);
}
