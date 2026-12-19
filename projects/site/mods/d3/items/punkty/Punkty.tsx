// @project-metadata
// Path: code/elementy-3d/punkty/Punkty.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useEffect, useState } from "preact/hooks";
import type { ElementScenyProps, NapisElementu } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { type NazwaPunktu, NAZWY_PUNKTOW, PUNKTY_SZESCIANU } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { NAZWA_NAD_PUNKTEM, WIELKOSC_PUNKTU } from "@/projects/site/mods/d3/items/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";
import { obiektPunktow } from "@/projects/site/mods/d3/items/punkty/obiekt.ts";
import WyborPunktow from "@/projects/site/mods/d3/items/punkty/WyborPunktow.tsx";
import { naPudlo } from "@/projects/site/mods/d3/items/wspolne/na-pudlo.ts";

/**
 * Element sceny „punkty”: wybrane w menu (WyborPunktow) punkty z projects/GRID3D/ŹRÓDŁO_NAZW.html jako duże kule w swoich
 * kolorach, z nazwami na znacznikach w tych samych kolorach. Punkty opisują sześcian (±1, ±1, ±1); na scenie tym
 * sześcianem jest pudło kanwy (wspolne/na-pudlo.ts), więc np. pX⁺ leży w środku ściany pudła, a pT″⁺ w jego
 * wierzchołku.
 */

export default function Punkty( { scena, dziedzina }: ElementScenyProps ) {
	const [ wybrane, setWybrane ] = useState<ReadonlySet<NazwaPunktu>>( () => new Set() );
	const [ nazwy, setNazwy ] = useState( true );
	const [ wielkosc, setWielkosc ] = useState<number>( WIELKOSC_PUNKTU[0] );

	useEffect( () => () => {
		scena.ustaw( null ); // kanwa zwalnia obiekt
		scena.napisy( null );
	}, [] );

	// po każdej zmianie wyboru budujemy obiekt od nowa (najwyżej 79 kul); kanwa zwalnia poprzedni
	useEffect( () => {
		const lista = NAZWY_PUNKTOW.filter( ( n ) => wybrane.has( n ) );
		const polozenie = ( n: NazwaPunktu ) => naPudlo( PUNKTY_SZESCIANU[n][0], dziedzina );
		const kolory = ( n: NazwaPunktu ) => KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
		scena.ustaw( lista.length === 0 ? null : obiektPunktow( lista.map( ( n ) => [ polozenie( n ), kolory( n )[0] ] ), wielkosc ) );
		scena.napisy(
			!nazwy || lista.length === 0 ? null : lista.map( ( n ): NapisElementu => {
				const [ tlo, tekst ] = kolory( n );
				return [ n, tekst, polozenie( n ), tlo, NAZWA_NAD_PUNKTEM ];
			} ),
		);
	}, [ wybrane, nazwy, wielkosc, dziedzina ] );

	const przelacz = ( n: NazwaPunktu ) =>
		setWybrane( ( w ) => {
			const nowe = new Set( w );
			if ( nowe.has( n ) ) nowe.delete( n );
			else nowe.add( n );
			return nowe;
		} );
	const ustawPunkty = ( lista: readonly NazwaPunktu[], pokaz: boolean ) =>
		setWybrane( ( w ) => {
			const nowe = new Set( w );
			for ( const n of lista ) {
				if ( pokaz ) nowe.add( n );
				else nowe.delete( n );
			}
			return nowe;
		} );

	return (
		<WyborPunktow
			wybrane={wybrane}
			przelacz={przelacz}
			ustawPunkty={ustawPunkty}
			nazwy={nazwy}
			ustawNazwy={setNazwy}
			wielkosc={wielkosc}
			ustawWielkosc={setWielkosc}
		/>
	);
}
