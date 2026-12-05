// @project-metadata
// Path: site/client/elementy-3d/bryly-platonskie/BrylyPlatonskie.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useRef, useState } from "preact/hooks";
import { Group, type Matrix4 } from "three";
import type { ElementScenyProps } from "@/site/client/scena-3d/element-sceny.ts";
import { zwolnij } from "@/site/client/scena-3d/zwolnij.ts";
import { BRYLY_PLATONSKIE, type KluczBrylyPlatonskiej, opisS } from "@/site/common/geom3d/bryly-platonskie.ts";
import { KIERUNEK_DOMYSLNY, KIERUNKI, KOLORY } from "@/site/client/elementy-3d/bryly-platonskie/dane.ts";
import { type ObiektBryly, obiektBryly } from "@/site/client/elementy-3d/bryly-platonskie/obiekt.ts";
import { ulozenie, ulozenieDwomaWierzcholkami } from "@/site/client/elementy-3d/bryly-platonskie/ulozenie.ts";

/**
 * Element sceny „bryły platońskie”: w panelu każdą z pięciu brył można włączyć, wybrać kierunek, na którym leży jej
 * wierzchołek (to ustala oś obrotu), i obrócić bryłę wokół tej osi — suwakiem albo wybierając kierunek, na którym
 * ma leżeć drugi wierzchołek. Wszystkie mają środek w (0, 0, 0) i promień sfery opisanej równy 1.
 */

interface StanBryly {
	readonly widoczna: boolean;
	/** Indeks w KIERUNKI. */
	readonly kierunek: number;
	/** Obrót wokół osi w stopniach (gdy nie ma drugiego wierzchołka). */
	readonly obrot: number;
	/** Indeks w KIERUNKI kierunku drugiego wierzchołka albo null — wtedy obrót ustala suwak. */
	readonly drugi: number | null;
}

type StanBryl = { readonly [K in KluczBrylyPlatonskiej]: StanBryly };

const POCZATEK: StanBryly = { widoczna: false, kierunek: KIERUNEK_DOMYSLNY, obrot: 0, drugi: null };
const STAN_POCZATKOWY: StanBryl = { czworoscian: POCZATEK, szescian: POCZATEK, osmioscian: POCZATEK, dwunastoscian: POCZATEK, dwudziestoscian: POCZATEK };
const KLUCZE = Object.keys( BRYLY_PLATONSKIE ) as KluczBrylyPlatonskiej[];
const OPISY_S: { readonly [K in KluczBrylyPlatonskiej]: string } = {
	czworoscian: opisS( BRYLY_PLATONSKIE.czworoscian.bryla ),
	szescian: opisS( BRYLY_PLATONSKIE.szescian.bryla ),
	osmioscian: opisS( BRYLY_PLATONSKIE.osmioscian.bryla ),
	dwunastoscian: opisS( BRYLY_PLATONSKIE.dwunastoscian.bryla ),
	dwudziestoscian: opisS( BRYLY_PLATONSKIE.dwudziestoscian.bryla ),
};

/**
 * Ułożenie bryły, numer drugiego węzła zakotwiczonego (null, gdy obrót ustala suwak) i jego odchyłka od wybranego
 * kierunku w stopniach. Pierwszym węzłem zakotwiczonym jest zawsze wierzchołek nr 0 (ulozenie.ts).
 */
function ustawienie( k: KluczBrylyPlatonskiej, s: StanBryly ): readonly [ macierz: Matrix4, drugiWezel: number | null, odchylka: number | null ] {
	const bryla = BRYLY_PLATONSKIE[k].bryla;
	const kierunek = KIERUNKI[s.kierunek] ?? KIERUNKI[KIERUNEK_DOMYSLNY];
	const drugi = s.drugi === null || s.drugi === s.kierunek ? undefined : KIERUNKI[s.drugi];
	if ( drugi === undefined ) return [ ulozenie( bryla, kierunek, s.obrot ), null, null ];
	const [ macierz, wezel, odchylka ] = ulozenieDwomaWierzcholkami( bryla, kierunek, drugi );
	return [ macierz, wezel < 0 ? null : wezel, odchylka ];
}

const opisOdchylki = ( o: number ): string => Number.isNaN( o ) ? "—" : o < 0.05 ? "dokładnie" : `±${o.toFixed( 1 )}°`;

export default function BrylyPlatonskie( { scena }: ElementScenyProps ) {
	const [ stan, setStan ] = useState<StanBryl>( STAN_POCZATKOWY );
	/** Grupa elementu w scenie (przez cały czas jego życia) i obiekty widocznych brył w niej. */
	const korzen = useRef<Group | null>( null );
	const obiekty = useRef( new Map<KluczBrylyPlatonskiej, ObiektBryly>() );

	useEffect( () => {
		const g = new Group();
		korzen.current = g;
		scena.ustaw( g );
		return () => {
			scena.ustaw( null ); // kanwa zwalnia grupę razem z bryłami
			korzen.current = null;
			obiekty.current.clear();
		};
	}, [] );

	// widoczność i ułożenie: bryłę budujemy przy włączeniu, potem zmieniamy tylko jej macierz
	useEffect( () => {
		const g = korzen.current;
		if ( g === null ) return;
		for ( const k of KLUCZE ) {
			const s = stan[k];
			let o = obiekty.current.get( k );
			if ( !s.widoczna ) {
				if ( o !== undefined ) {
					g.remove( o.grupa );
					zwolnij( o.grupa );
					obiekty.current.delete( k );
				}
				continue;
			}
			if ( o === undefined ) {
				o = obiektBryly( BRYLY_PLATONSKIE[k].bryla, KOLORY[k] );
				o.grupa.matrixAutoUpdate = false;
				g.add( o.grupa );
				obiekty.current.set( k, o );
			}
			const [ macierz, drugiWezel ] = ustawienie( k, s );
			o.grupa.matrix.copy( macierz );
			o.grupa.matrixWorldNeedsUpdate = true;
			o.kotwice( 0, drugiWezel );
		}
		scena.odswiez();
	}, [ stan ] );

	const zmien = ( k: KluczBrylyPlatonskiej, zmiana: Partial<StanBryly> ) => setStan( ( s ) => ( { ...s, [k]: { ...s[k], ...zmiana } } ) );

	return (
		<>
			{KLUCZE.map( ( k ) => {
				const b = BRYLY_PLATONSKIE[k], s = stan[k];
				const odchylka = s.widoczna ? ustawienie( k, s )[2] : null;
				return (
					<div key={k} class="kanwa3d-pozycja">
						<label class="kanwa3d-przelacznik">
							<input type="checkbox" checked={s.widoczna} onChange={( e ) => zmien( k, { widoczna: e.currentTarget.checked } )} />
							<span class="kanwa3d-probka" style={`background: ${KOLORY[k]}`} />
							<span>
								{b.nazwa} <span class="kanwa3d-opis">({b.nazwaAng})</span>
							</span>
						</label>
						<div class="kanwa3d-opis">{OPISY_S[k]}</div>
						{s.widoczna && (
							<>
								<label class="kanwa3d-pole">
									<span>1. wierzchołek na</span>
									<select
										value={String( s.kierunek )}
										onChange={( e ) => {
											const kierunek = Number( e.currentTarget.value );
											// drugi wierzchołek nie może leżeć na tym samym kierunku co pierwszy
											zmien( k, { kierunek, ...( s.drugi === kierunek ? { drugi: null } : {} ) } );
										}}
									>
										{KIERUNKI.map( ( d, i ) => <option key={i} value={String( i )}>[{d.join( "," )}]</option> )}
									</select>
								</label>
								<label class="kanwa3d-pole">
									<span>2. wierzchołek na</span>
									<select
										value={s.drugi === null ? "" : String( s.drugi )}
										onChange={( e ) => zmien( k, { drugi: e.currentTarget.value === "" ? null : Number( e.currentTarget.value ) } )}
									>
										<option value="">— obrót suwakiem</option>
										{KIERUNKI.map( ( d, i ) => i === s.kierunek ? null : <option key={i} value={String( i )}>[{d.join( "," )}]</option> )}
									</select>
									{odchylka !== null && <output title="Odchyłka drugiego wierzchołka od wybranego kierunku">{opisOdchylki( odchylka )}</output>}
								</label>
								{s.drugi === null && (
									<label class="kanwa3d-pole">
										<span>Obrót wokół osi</span>
										<input type="range" min={-180} max={180} step={1} value={s.obrot} onInput={( e ) => zmien( k, { obrot: Number( e.currentTarget.value ) } )} />
										<output>{s.obrot}°</output>
									</label>
								)}
							</>
						)}
					</div>
				);
			} )}
		</>
	);
}
