// @project-metadata
// Path: code/elementy-3d/scianki/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaScianki, SCIANKI_SZESCIANU } from "@/projects/site/mods/d3/geom/scianki-szescianu.ts";
import { ulamek } from "@/projects/site/mods/d3/items/punkty/zapis.ts";

/** Opis po najechaniu: nazwa i rogi po obwodzie, np. „T⁺: (0, 0, 1), (0, 1, 0), (1, 0, 0)”. */
export function opisScianki( n: NazwaScianki ): string {
	return `${n}: ${SCIANKI_SZESCIANU[n][0].map( ( r ) => `(${r.map( ulamek ).join( ", " )})` ).join( ", " )}`;
}
