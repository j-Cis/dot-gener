// @project-metadata
// Path: code/geom3d/punkty-na.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaPunktu, NAZWY_PUNKTOW, PUNKTY_SZESCIANU } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { dlugosc, iloczynSkalarny, iloczynWektorowy, roznica, type Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";

/**
 * Które nazwane punkty (punkty-szescianu.ts) leżą na odcinku albo na ściance. Współrzędne są ułamkami o mianownikach
 * 1, 2 i 3, więc wystarcza mała tolerancja na błąd zaokrągleń; wynik idzie w kolejności NAZWY_PUNKTOW.
 */
const TOLERANCJA = 1e-9;

/** Punkty na odcinku a–b, z końcami włącznie. */
export function punktyNaOdcinku( a: Wektor3, b: Wektor3 ): NazwaPunktu[] {
	const ab = roznica( b, a ), dl2 = iloczynSkalarny( ab, ab );
	return NAZWY_PUNKTOW.filter( ( n ) => {
		const ap = roznica( PUNKTY_SZESCIANU[n][0], a );
		const t = iloczynSkalarny( ap, ab );
		return dlugosc( iloczynWektorowy( ap, ab ) ) <= TOLERANCJA && t >= -TOLERANCJA && t <= dl2 + TOLERANCJA;
	} );
}

/**
 * Punkty na płaskiej, wypukłej ściance o rogach po obwodzie: w jej płaszczyźnie i po wewnętrznej stronie każdego
 * boku (rogi i boki włącznie). Normalna z pierwszych trzech rogów ma ten sam zwrot co obieg rogów, więc dla punktów
 * w środku każdy iloczyn mieszany jest nieujemny.
 */
export function punktyNaSciance( rogi: readonly Wektor3[] ): NazwaPunktu[] {
	const [ r0, r1, r2 ] = rogi;
	if ( r0 === undefined || r1 === undefined || r2 === undefined ) return [];
	const normalna = iloczynWektorowy( roznica( r1, r0 ), roznica( r2, r0 ) );
	return NAZWY_PUNKTOW.filter( ( n ) => {
		const p = PUNKTY_SZESCIANU[n][0];
		if ( Math.abs( iloczynSkalarny( normalna, roznica( p, r0 ) ) ) > TOLERANCJA ) return false;
		return rogi.every( ( r, i ) => {
			const nastepny = rogi[( i + 1 ) % rogi.length] ?? r;
			return iloczynSkalarny( normalna, iloczynWektorowy( roznica( nastepny, r ), roznica( p, r ) ) ) >= -TOLERANCJA;
		} );
	} );
}
