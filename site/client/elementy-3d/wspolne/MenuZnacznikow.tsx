// @project-metadata
// Path: site/client/elementy-3d/wspolne/MenuZnacznikow.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";

/** Grupa w menu: [tytuł, elementy po kolei]. */
export type GrupaZnacznikow<T> = readonly [ tytul: string, lista: readonly T[] ];

/**
 * Menu jak w elemencie „punkty”, dla odcinków i ścianek: nazwy na scenie (wł./wył.), wielkość kul punktów, „pokaż
 * wszystkie” / „ukryj wszystkie” i grupy znaczników. Kliknięcie znacznika pokazuje element albo go chowa; niewybrane
 * są przygaszone. Przy grupie przyciski „wszystkie” / „żadne”, a po najechaniu na znacznik — jego opis.
 */
interface Props<T extends string> {
	/** Podpis pola „nazwy na scenie”. */
	readonly podpisNazw: string;
	readonly nazwy: boolean;
	readonly ustawNazwy: ( v: boolean ) => void;
	readonly wielkosc: number;
	readonly ustawWielkosc: ( v: number ) => void;
	readonly wszystkie: readonly T[];
	readonly grupy: readonly GrupaZnacznikow<T>[];
	readonly wybrane: ReadonlySet<T>;
	readonly przelacz: ( n: T ) => void;
	readonly ustaw: ( lista: readonly T[], pokaz: boolean ) => void;
	/** Tekst znacznika, jego styl (kolory) i opis po najechaniu. */
	readonly tekst: ( n: T ) => string;
	readonly styl: ( n: T ) => string;
	readonly opis: ( n: T ) => string;
}

export default function MenuZnacznikow<T extends string>(
	{ podpisNazw, nazwy, ustawNazwy, wielkosc, ustawWielkosc, wszystkie, grupy, wybrane, przelacz, ustaw, tekst, styl, opis }: Props<T>,
) {
	const [ , min, max, krok ] = WIELKOSC_PUNKTU;
	return (
		<>
			<label class="kanwa3d-przelacznik">
				<input type="checkbox" checked={nazwy} onChange={( e ) => ustawNazwy( e.currentTarget.checked )} />
				<span>{podpisNazw}</span>
			</label>
			<label class="kanwa3d-pole">
				<span>Wielkość punktów</span>
				<input type="range" min={min} max={max} step={krok} value={wielkosc} onInput={( e ) => ustawWielkosc( Number( e.currentTarget.value ) )} />
				<output>{wielkosc.toFixed( 2 )}</output>
			</label>
			<div class="kanwa3d-wybor">
				<button type="button" class="kanwa3d-przycisk" onClick={() => ustaw( wszystkie, true )}>pokaż wszystkie</button>
				<button type="button" class="kanwa3d-przycisk" onClick={() => ustaw( wszystkie, false )}>ukryj wszystkie</button>
			</div>
			<div class="kanwa3d-opis">pokazane: {wybrane.size} z {wszystkie.length}</div>
			{grupy.map( ( [ tytul, lista ] ) => (
				<div key={tytul} class="kanwa3d-grupa">
					<div class="kanwa3d-grupa-naglowek">
						<span>
							{tytul} <span class="kanwa3d-opis">({lista.filter( ( n ) => wybrane.has( n ) ).length}/{lista.length})</span>
						</span>
						<button type="button" class="kanwa3d-przycisk" title="Pokaż całą grupę" onClick={() => ustaw( lista, true )}>wszystkie</button>
						<button type="button" class="kanwa3d-przycisk" title="Ukryj całą grupę" onClick={() => ustaw( lista, false )}>żadne</button>
					</div>
					<div class="kanwa3d-znaczniki">
						{lista.map( ( n ) => (
							<button
								key={n}
								type="button"
								class="kanwa3d-znacznik"
								aria-pressed={wybrane.has( n )}
								style={styl( n )}
								title={opis( n )}
								onClick={() => przelacz( n )}
							>
								{tekst( n )}
							</button>
						) )}
					</div>
				</div>
			) )}
		</>
	);
}
