// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/BrylyPlatonskie.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useRef, useState } from "preact/hooks";
import { Group } from "three";
import type { ElementScenyProps } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { zwolnij } from "@/projects/site/mods/d3/camera/zwolnij.ts";
import { BRYLY_PLATONSKIE, type KluczBrylyPlatonskiej, opisS } from "@/projects/site/mods/d3/geom/bryly-platonskie.ts";
import BlokadyBryly from "@/projects/site/mods/d3/items/bryly-platonskie/BlokadyBryly.tsx";
import { KOLORY, KROK_KRYCIA, KRYCIE_SCIAN } from "@/projects/site/mods/d3/items/bryly-platonskie/dane.ts";
import { type ObiektBryly, obiektBryly } from "@/projects/site/mods/d3/items/bryly-platonskie/obiekt.ts";
import PodzialBryly from "@/projects/site/mods/d3/items/bryly-platonskie/PodzialBryly.tsx";
import { STAN_POCZATKOWY_BRYLY, type StanBryly } from "@/projects/site/mods/d3/items/bryly-platonskie/stan.ts";
import { type Geometria, geometria, type Kontekst, kontekst, type Uklad, uklad } from "@/projects/site/mods/d3/items/bryly-platonskie/uklad.ts";

/**
 * Element sceny „bryły platońskie”: w panelu każdą z pięciu brył można włączyć, zablokować jej węzły na osiach
 * i płaszczyznach (BlokadyBryly) i podzielić jej ściany (PodzialBryly). Wszystkie mają środek w (0, 0, 0) i promień
 * sfery opisanej na bryle bazowej równy 1. Jeden suwak na górze ustawia krycie ścian wszystkich brył.
 */

type StanBryl = { readonly [K in KluczBrylyPlatonskiej]: StanBryly };

const STAN_POCZATKOWY: StanBryl = {
	czworoscian: STAN_POCZATKOWY_BRYLY,
	szescian: STAN_POCZATKOWY_BRYLY,
	osmioscian: STAN_POCZATKOWY_BRYLY,
	dwunastoscian: STAN_POCZATKOWY_BRYLY,
	dwudziestoscian: STAN_POCZATKOWY_BRYLY,
};
const KLUCZE = Object.keys( BRYLY_PLATONSKIE ) as KluczBrylyPlatonskiej[];
const OPISY_S: { readonly [K in KluczBrylyPlatonskiej]: string } = {
	czworoscian: opisS( BRYLY_PLATONSKIE.czworoscian.bryla ),
	szescian: opisS( BRYLY_PLATONSKIE.szescian.bryla ),
	osmioscian: opisS( BRYLY_PLATONSKIE.osmioscian.bryla ),
	dwunastoscian: opisS( BRYLY_PLATONSKIE.dwunastoscian.bryla ),
	dwudziestoscian: opisS( BRYLY_PLATONSKIE.dwudziestoscian.bryla ),
};

/** Wszystko, co liczymy dla widocznej bryły: dane wspólne blokad, ułożenie i geometrię z jej kluczem. */
type Obliczenia = readonly [ kontekst: Kontekst, uklad: Uklad, geometria: Geometria ];

/** Obiekt bryły na scenie i klucz geometrii, z której go zbudowano — inny klucz oznacza przebudowę. */
type NaScenie = readonly [ obiekt: ObiektBryly, klucz: string ];

export default function BrylyPlatonskie( { scena }: ElementScenyProps ) {
	const [ stan, setStan ] = useState<StanBryl>( STAN_POCZATKOWY );
	/** Krycie ścian wszystkich brył: 0 — niewidoczne, 1 — pełne. */
	const [ krycie, setKrycie ] = useState( KRYCIE_SCIAN );
	/** Grupa elementu w scenie (przez cały czas jego życia) i obiekty widocznych brył w niej. */
	const korzen = useRef<Group | null>( null );
	const obiekty = useRef( new Map<KluczBrylyPlatonskiej, NaScenie>() );

	const obliczone = new Map<KluczBrylyPlatonskiej, Obliczenia>();
	for ( const k of KLUCZE ) {
		if ( !stan[k].widoczna ) continue;
		const kx = kontekst( k, stan[k] );
		obliczone.set( k, [ kx, uklad( kx, stan[k] ), geometria( kx, stan[k] ) ] );
	}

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

	// obiekt bryły budujemy przy włączeniu i przy zmianie geometrii (podział, wysokość); poza tym zmieniamy tylko macierz
	useEffect( () => {
		const g = korzen.current;
		if ( g === null ) return;
		for ( const k of KLUCZE ) {
			const o = obliczone.get( k );
			let naScenie = obiekty.current.get( k );
			if ( naScenie !== undefined && ( o === undefined || naScenie[1] !== o[2][1] ) ) {
				g.remove( naScenie[0].grupa );
				zwolnij( naScenie[0].grupa );
				obiekty.current.delete( k );
				naScenie = undefined;
			}
			if ( o === undefined ) continue;
			const [ , u, [ bryla, klucz, gwiazda ] ] = o;
			if ( naScenie === undefined ) {
				const nowy = obiektBryly( bryla, KOLORY[k], gwiazda );
				nowy.grupa.matrixAutoUpdate = false;
				g.add( nowy.grupa );
				naScenie = [ nowy, klucz ];
				obiekty.current.set( k, naScenie );
			}
			const [ obiekt ] = naScenie;
			obiekt.grupa.matrix.copy( u.macierz );
			obiekt.grupa.matrixWorldNeedsUpdate = true;
			obiekt.kotwice( ...u.kotwice );
			obiekt.krycieScian( krycie );
		}
		scena.odswiez();
	}, [ stan, krycie ] );

	const zmien = ( k: KluczBrylyPlatonskiej, zmiana: Partial<StanBryly> ) => setStan( ( s ) => ( { ...s, [k]: { ...s[k], ...zmiana } } ) );

	return (
		<>
			<label class="kanwa3d-pole" title="Krycie ścian wszystkich brył: 0% — niewidoczne, 100% — pełne">
				<span>Krycie ścian</span>
				<input type="range" min={0} max={1} step={KROK_KRYCIA} value={krycie} onInput={( e ) => setKrycie( Number( e.currentTarget.value ) )} />
				<output>{Math.round( krycie * 100 )}%</output>
			</label>
			{KLUCZE.map( ( k ) => {
				const b = BRYLY_PLATONSKIE[k], s = stan[k], o = obliczone.get( k );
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
						{o !== undefined && (
							<>
								<BlokadyBryly klucz={k} stan={s} kontekst={o[0]} uklad={o[1]} zmien={( z ) => zmien( k, z )} />
								<PodzialBryly stan={s} kontekst={o[0]} geometria={o[2][0]} zmien={( z ) => zmien( k, z )} />
							</>
						)}
					</div>
				);
			} )}
		</>
	);
}
