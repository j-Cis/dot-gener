// @project-metadata
// Path: site/client/elementy-3d/scianki/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaScianki, SCIANKI_SZESCIANU } from "@/site/common/geom3d/scianki-szescianu.ts";
import { ulamek } from "@/site/client/elementy-3d/punkty/zapis.ts";

/** Opis po najechaniu: nazwa i rogi po obwodzie, np. „fo1 T⁺ oct: (0, 0, 1), (0, 1, 0), (1, 0, 0)”. */
export function opisScianki( n: NazwaScianki ): string {
	return `${n}: ${SCIANKI_SZESCIANU[n][0].map( ( r ) => `(${r.map( ulamek ).join( ", " )})` ).join( ", " )}`;
}
