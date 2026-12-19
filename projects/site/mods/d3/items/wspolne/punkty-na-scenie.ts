// @project-metadata
// Path: code/elementy-3d/wspolne/punkty-na-scenie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Dziedzina } from "@/projects/site/mods/d3/camera/dziedzina.ts";
import type { NapisElementu } from "@/projects/site/mods/d3/camera/element-sceny.ts";
import { type NazwaPunktu, PUNKTY_SZESCIANU } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { NAZWA_NAD_PUNKTEM } from "@/projects/site/mods/d3/items/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";
import type { PunktNaScenie } from "@/projects/site/mods/d3/items/punkty/obiekt.ts";
import { naPudlo } from "@/projects/site/mods/d3/items/wspolne/na-pudlo.ts";

/** Nazwane punkty na pudle kanwy, w swoich kolorach — do obiektPunktow (punkty/obiekt.ts). */
export const punktyNaScenie = ( lista: readonly NazwaPunktu[], dziedzina: Dziedzina ): PunktNaScenie[] =>
	lista.map( ( n ) => [ naPudlo( PUNKTY_SZESCIANU[n][0], dziedzina ), KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]][0] ] );

/** Nazwy tych punktów na znacznikach w ich kolorach, nad punktami — jak w elemencie „punkty”. */
export const napisyPunktow = ( lista: readonly NazwaPunktu[], dziedzina: Dziedzina ): NapisElementu[] =>
	lista.map( ( n ) => {
		const [ tlo, tekst ] = KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
		return [ n, tekst, naPudlo( PUNKTY_SZESCIANU[n][0], dziedzina ), tlo, NAZWA_NAD_PUNKTEM ];
	} );
