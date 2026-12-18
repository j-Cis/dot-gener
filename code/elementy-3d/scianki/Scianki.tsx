// @project-metadata
// Path: code/elementy-3d/scianki/Scianki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import type { ElementScenyProps, NapisElementu } from "@/code/scena-3d/element-sceny.ts";
import { punktyNaSciance } from "@/code/geom3d/punkty-na.ts";
import { NAZWY_PUNKTOW } from "@/code/geom3d/punkty-szescianu.ts";
import { type NazwaScianki, NAZWY_SCIANEK, SCIANKI_SZESCIANU } from "@/code/geom3d/scianki-szescianu.ts";
import { razy, suma, type Wektor3 } from "@/code/geom3d/wektor3.ts";
import { WIELKOSC_PUNKTU } from "@/code/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/code/elementy-3d/punkty/kolory.ts";
import { obiektPunktow } from "@/code/elementy-3d/punkty/obiekt.ts";
import { type BelkaNaScenie, obiektBelek } from "@/code/elementy-3d/wspolne/belki.ts";
import MenuZnacznikow from "@/code/elementy-3d/wspolne/MenuZnacznikow.tsx";
import { naPudlo } from "@/code/elementy-3d/wspolne/na-pudlo.ts";
import { napisyPunktow, punktyNaScenie } from "@/code/elementy-3d/wspolne/punkty-na-scenie.ts";
import { stylZnacznika } from "@/code/elementy-3d/wspolne/styl-znacznika.ts";
import { useWybor } from "@/code/elementy-3d/wspolne/wybor.ts";
import { GRUPY_SCIANEK, KRYCIE_SCIANKI, PROMIEN_KRAWEDZI } from "@/code/elementy-3d/scianki/dane.ts";
import { obiektScianek } from "@/code/elementy-3d/scianki/obiekt.ts";
import { opisScianki } from "@/code/elementy-3d/scianki/zapis.ts";

/** Środek ciężkości rogów — tam stoi nazwa ścianki. */
const srodekRogow = ( rogi: readonly Wektor3[] ): Wektor3 => razy( rogi.reduce( suma, [ 0, 0, 0 ] ), 1 / rogi.length );

/**
 * Element sceny „ścianki”: wybrane w menu ścianki (nazwy jak w projects/GRID3D/ŹRÓDŁO_NAZW.html) z półprzezroczystym tłem, wytłuszczonymi
 * krawędziami (belkami) i ich punktami — wszystkimi nazwanymi punktami, które leżą na ściance (rogi, środki krawędzi,
 * środek itd.). Kolor ścianki to kolor emoji jej nazwy; nazwa stoi w środku ścianki na znaczniku w tym kolorze.
 */
export default function Scianki( { scena, dziedzina }: ElementScenyProps ) {
	const [ wybrane, przelacz, ustaw ] = useWybor<NazwaScianki>();
	const [ nazwy, setNazwy ] = useState( true );
	const [ wielkosc, setWielkosc ] = useState<number>( WIELKOSC_PUNKTU[0] );

	useEffect( () => () => {
		scena.ustaw( null ); // kanwa zwalnia obiekt
		scena.napisy( null );
	}, [] );

	// po każdej zmianie budujemy obiekt od nowa; kanwa zwalnia poprzedni
	useEffect( () => {
		const lista = NAZWY_SCIANEK.filter( ( n ) => wybrane.has( n ) );
		if ( lista.length === 0 ) {
			scena.ustaw( null );
			scena.napisy( null );
			return;
		}
		const naSciankach = new Set( lista.flatMap( ( n ) => punktyNaSciance( SCIANKI_SZESCIANU[n][0] ) ) );
		const punkty = NAZWY_PUNKTOW.filter( ( p ) => naSciankach.has( p ) );
		const naScenie = lista.map( ( n ) => {
			const [ rogi, r ] = SCIANKI_SZESCIANU[n];
			return [ rogi.map( ( q ) => naPudlo( q, dziedzina ) ), KOLORY_PUNKTOW[r][0] ] as const;
		} );
		const krawedzie = naScenie.flatMap( ( [ rogi, kolor ] ) => rogi.map( ( q, i ): BelkaNaScenie => [ q, rogi[( i + 1 ) % rogi.length] ?? q, kolor ] ) );
		const grupa = new Group();
		grupa.add( obiektScianek( naScenie, KRYCIE_SCIANKI ) );
		grupa.add( obiektBelek( krawedzie, PROMIEN_KRAWEDZI ) );
		grupa.add( obiektPunktow( punktyNaScenie( punkty, dziedzina ), wielkosc ) );
		scena.ustaw( grupa );
		scena.napisy(
			!nazwy ? null : [
				...lista.map( ( n ): NapisElementu => {
					const [ rogi, r ] = SCIANKI_SZESCIANU[n];
					const [ tlo, tekst ] = KOLORY_PUNKTOW[r];
					return [ n, tekst, naPudlo( srodekRogow( rogi ), dziedzina ), tlo, 0 ];
				} ),
				...napisyPunktow( punkty, dziedzina ),
			],
		);
	}, [ wybrane, nazwy, wielkosc, dziedzina ] );

	return (
		<MenuZnacznikow
			podpisNazw="nazwy ścianek i punktów na scenie"
			nazwy={nazwy}
			ustawNazwy={setNazwy}
			wielkosc={wielkosc}
			ustawWielkosc={setWielkosc}
			wszystkie={NAZWY_SCIANEK}
			grupy={GRUPY_SCIANEK}
			wybrane={wybrane}
			przelacz={przelacz}
			ustaw={ustaw}
			tekst={( n ) => n}
			styl={( n ) => stylZnacznika( [ SCIANKI_SZESCIANU[n][1] ] )}
			opis={opisScianki}
		/>
	);
}
