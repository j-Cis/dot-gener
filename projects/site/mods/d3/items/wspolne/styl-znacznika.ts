// @project-metadata
// Path: code/elementy-3d/wspolne/styl-znacznika.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { RodzinaPunktu } from "@/projects/site/mods/d3/geom/punkty-szescianu.ts";
import { KOLORY_PUNKTOW } from "@/projects/site/mods/d3/items/punkty/kolory.ts";

/**
 * Styl znacznika w menu dla nazwy z jednym albo kilkoma kolorami (emoji w projects/GRID3D/ŹRÓDŁO_NAZW.html, np. 🔵🟨 dla
 * „zw”): tło i tekst w pierwszym kolorze, a pozostałe kolory — pasek u dołu znacznika, po równo, w tej samej
 * kolejności co emoji.
 */
export function stylZnacznika( [ pierwsza, ...pozostale ]: readonly [ RodzinaPunktu, ...RodzinaPunktu[] ] ): string {
	const [ tlo, tekst ] = KOLORY_PUNKTOW[pierwsza];
	if ( pozostale.length === 0 ) return `background: ${tlo}; color: ${tekst}`;
	const krok = 100 / pozostale.length;
	const pasy = pozostale.map( ( r, i ) => `${KOLORY_PUNKTOW[r][0]} ${i * krok}% ${( i + 1 ) * krok}%` ).join( ", " );
	return `background: linear-gradient(90deg, ${pasy}) bottom / 100% 4px no-repeat, ${tlo}; color: ${tekst}`;
}
