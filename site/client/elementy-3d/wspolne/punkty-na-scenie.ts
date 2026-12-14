// @project-metadata
// Path: site/client/elementy-3d/wspolne/punkty-na-scenie.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Dziedzina } from "@/site/client/scena-3d/dziedzina.ts";
import type { NapisElementu } from "@/site/client/scena-3d/element-sceny.ts";
import { type NazwaPunktu, PUNKTY_SZESCIANU } from "@/site/common/geom3d/punkty-szescianu.ts";
import { NAZWA_NAD_PUNKTEM } from "@/site/client/elementy-3d/punkty/dane.ts";
import { KOLORY_PUNKTOW } from "@/site/client/elementy-3d/punkty/kolory.ts";
import type { PunktNaScenie } from "@/site/client/elementy-3d/punkty/obiekt.ts";
import { naPudlo } from "@/site/client/elementy-3d/wspolne/na-pudlo.ts";

/** Nazwane punkty na pudle kanwy, w swoich kolorach — do obiektPunktow (punkty/obiekt.ts). */
export const punktyNaScenie = ( lista: readonly NazwaPunktu[], dziedzina: Dziedzina ): PunktNaScenie[] =>
	lista.map( ( n ) => [ naPudlo( PUNKTY_SZESCIANU[n][0], dziedzina ), KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]][0] ] );

/** Nazwy tych punktów na znacznikach w ich kolorach, nad punktami — jak w elemencie „punkty”. */
export const napisyPunktow = ( lista: readonly NazwaPunktu[], dziedzina: Dziedzina ): NapisElementu[] =>
	lista.map( ( n ) => {
		const [ tlo, tekst ] = KOLORY_PUNKTOW[PUNKTY_SZESCIANU[n][1]];
		return [ n, tekst, naPudlo( PUNKTY_SZESCIANU[n][0], dziedzina ), tlo, NAZWA_NAD_PUNKTEM ];
	} );
