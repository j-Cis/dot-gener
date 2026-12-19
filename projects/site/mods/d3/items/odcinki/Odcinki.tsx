// @project-metadata
// Path: code/elementy-3d/odcinki/Odcinki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import type { ElementScenyProps, NapisElementu } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { type NazwaOdcinka, NAZWY_ODCINKOW, nazwyOdcinka, ODCINKI_SZESCIANU } from "@/projects/site/mods/d3/geom/odcinki-szescianu.ts";
import { punktyNaOdcinku } from "@/projects/site/mods/d3/geom/punkty-na.ts";
import { NAZWY_PUNKTOW } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { razy, roznica, suma } from "@/projects/site/mods/d3/geom/wektor3.ts";
import { WIELKOSC_PUNKTU } from "@/projects/site/mods/d3/items/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";
import { obiektPunktow } from "@/projects/site/mods/d3/items/punkty/obiekt.ts";
import { obiektBelek } from "@/projects/site/mods/d3/items/wspolne/belki.ts";
import MenuZnacznikow from "@/projects/site/mods/d3/items/wspolne/MenuZnacznikow.tsx";
import { naPudlo } from "@/projects/site/mods/d3/items/wspolne/na-pudlo.ts";
import { napisyPunktow, punktyNaScenie } from "@/projects/site/mods/d3/items/wspolne/punkty-na-scenie.ts";
import { stylZnacznika } from "@/projects/site/mods/d3/items/wspolne/styl-znacznika.ts";
import { useWybor } from "@/projects/site/mods/d3/items/wspolne/wybor.ts";
import { GRUPY_ODCINKOW, NAZWA_NA_ODCINKU, PROMIEN_ODCINKA } from "@/projects/site/mods/d3/items/odcinki/dane.ts";
import { opisOdcinka } from "@/projects/site/mods/d3/items/odcinki/zapis.ts";

/**
 * Element sceny „odcinki”: wybrane w menu nazwy odcinków (projects/GRID3D/ŹRÓDŁO_NAZW.html) jako wytłuszczone belki w kolorze
 * pierwszego emoji tej nazwy, razem z ich punktami — wszystkimi nazwanymi punktami, które na nich leżą (końce i punkty
 * pośrodku, np. na osi t: pT″⁻, pT′⁻, pT⁻, p0, pT⁺, pT′⁺, pT″⁺). Z nazw jednego odcinka (np. tx⁺ i ux⁺) naraz może
 * być wybrana tylko jedna. Nazwa stoi przy odcinku na znaczniku w tym samym kolorze, a nazwy punktów — jak w
 * elemencie „punkty”.
 */
export default function Odcinki( { scena, dziedzina }: ElementScenyProps ) {
	const [ wybrane, przelacz, ustaw ] = useWybor<NazwaOdcinka>( nazwyOdcinka );
	const [ nazwy, setNazwy ] = useState( true );
	const [ wielkosc, setWielkosc ] = useState<number>( WIELKOSC_PUNKTU[0] );

	useEffect( () => () => {
		scena.ustaw( null ); // kanwa zwalnia obiekt
		scena.napisy( null );
	}, [] );

	// po każdej zmianie budujemy obiekt od nowa; kanwa zwalnia poprzedni
	useEffect( () => {
		const lista = NAZWY_ODCINKOW.filter( ( n ) => wybrane.has( n ) );
		if ( lista.length === 0 ) {
			scena.ustaw( null );
			scena.napisy( null );
			return;
		}
		const naOdcinkach = new Set( lista.flatMap( ( n ) => punktyNaOdcinku( ODCINKI_SZESCIANU[n][0], ODCINKI_SZESCIANU[n][1] ) ) );
		const punkty = NAZWY_PUNKTOW.filter( ( p ) => naOdcinkach.has( p ) );
		const grupa = new Group();
		grupa.add( obiektBelek(
			lista.map( ( n ) => {
				const [ a, b, [ r ] ] = ODCINKI_SZESCIANU[n];
				return [ naPudlo( a, dziedzina ), naPudlo( b, dziedzina ), KOLORY_PUNKTOW[r][0] ];
			} ),
			PROMIEN_ODCINKA,
		) );
		grupa.add( obiektPunktow( punktyNaScenie( punkty, dziedzina ), wielkosc ) );
		scena.ustaw( grupa );
		scena.napisy(
			!nazwy ? null : [
				...lista.map( ( n ): NapisElementu => {
					const [ a, b, [ r ] ] = ODCINKI_SZESCIANU[n];
					const [ tlo, tekst ] = KOLORY_PUNKTOW[r];
					return [ n, tekst, naPudlo( suma( a, razy( roznica( b, a ), NAZWA_NA_ODCINKU ) ), dziedzina ), tlo, 0 ];
				} ),
				...napisyPunktow( punkty, dziedzina ),
			],
		);
	}, [ wybrane, nazwy, wielkosc, dziedzina ] );

	return (
		<MenuZnacznikow
			podpisNazw="nazwy odcinków i punktów na scenie"
			nazwy={nazwy}
			ustawNazwy={setNazwy}
			wielkosc={wielkosc}
			ustawWielkosc={setWielkosc}
			wszystkie={NAZWY_ODCINKOW}
			grupy={GRUPY_ODCINKOW}
			wybrane={wybrane}
			przelacz={przelacz}
			ustaw={ustaw}
			tekst={( n ) => n}
			styl={( n ) => stylZnacznika( ODCINKI_SZESCIANU[n][2] )}
			opis={opisOdcinka}
		/>
	);
}
