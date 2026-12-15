// @project-metadata
// Path: site/client/elementy-3d/odcinki/Odcinki.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useState } from "preact/hooks";
import { Group } from "three";
import type { ElementScenyProps, NapisElementu } from "@/site/client/scena-3d/element-sceny.ts";
import { type NazwaOdcinka, NAZWY_ODCINKOW, nazwyOdcinka, ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
import { punktyNaOdcinku } from "@/site/common/geom3d/punkty-na.ts";
import { NAZWY_PUNKTOW } from "@/site/common/geom3d/punkty-szescianu.ts";
import { razy, roznica, suma } from "@/site/common/geom3d/wektor3.ts";
import { WIELKOSC_PUNKTU } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import { obiektPunktow } from "@/site/client/elementy-3d/punkty/obiekt.ts";
import { obiektBelek } from "@/site/client/elementy-3d/wspolne/belki.ts";
import MenuZnacznikow from "@/site/client/elementy-3d/wspolne/MenuZnacznikow.tsx";
import { naPudlo } from "@/site/client/elementy-3d/wspolne/na-pudlo.ts";
import { napisyPunktow, punktyNaScenie } from "@/site/client/elementy-3d/wspolne/punkty-na-scenie.ts";
import { stylZnacznika } from "@/site/client/elementy-3d/wspolne/styl-znacznika.ts";
import { useWybor } from "@/site/client/elementy-3d/wspolne/wybor.ts";
import { GRUPY_ODCINKOW, NAZWA_NA_ODCINKU, PROMIEN_ODCINKA } from "@/site/client/elementy-3d/odcinki/dane.ts";
import { opisOdcinka } from "@/site/client/elementy-3d/odcinki/zapis.ts";

/**
 * Element sceny „odcinki”: wybrane w menu nazwy odcinków (projects/GRID3D/ŹRÓDŁO_NAZW.html) jako wytłuszczone belki w kolorze
 * pierwszego emoji tej nazwy, razem z ich punktami — wszystkimi nazwanymi punktami, które na nich leżą (końce i punkty
 * pośrodku, np. na osi t: pT″⁻, pT′⁻, pT⁻, p0, pT⁺, pT′⁺, pT″⁺). Z nazw jednego odcinka (np. tx⁺ i wx⁺) naraz może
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
