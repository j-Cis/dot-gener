// @project-metadata
// Path: site/client/elementy-3d/punkty/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaPunktu, PUNKTY_SZESCIANU } from "@/site/common/geom3d/punkty-szescianu.ts";

/** Liczba jak w tabeli: całkowita albo ułamek o mianowniku 2 lub 3 (np. −1/3); inne — dziesiętnie. */
export function ulamek( v: number ): string {
	for ( const mianownik of [ 1, 2, 3 ] ) {
		const licznik = Math.round( v * mianownik );
		if ( Math.abs( v * mianownik - licznik ) > 1e-9 ) continue;
		const znak = licznik < 0 ? "−" : "";
		return mianownik === 1 ? `${znak}${Math.abs( licznik )}` : `${znak}${Math.abs( licznik )}/${mianownik}`;
	}
	return String( v );
}

/** Opis punktu jak w tabeli: „pTᶻ⁰ = (1/2, 1/2, 0) = pI⁺′”. */
export function opisPunktu( n: NazwaPunktu ): string {
	const [ wsp, , drugaNazwa ] = PUNKTY_SZESCIANU[n];
	return `${n} = (${wsp.map( ulamek ).join( ", " )})${drugaNazwa === null ? "" : ` = ${drugaNazwa}`}`;
}
