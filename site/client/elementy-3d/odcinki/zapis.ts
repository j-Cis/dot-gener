// @project-metadata
// Path: site/client/elementy-3d/odcinki/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaOdcinka, nazwyOdcinka, ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
import { ulamek } from "@/site/client/elementy-3d/punkty/zapis.ts";

/** Opis po najechaniu: wszystkie nazwy tego odcinka i jego końce, np. „tx⁺ = wx⁺: (1, 1, 1) → (1, −1, −1)”. */
export function opisOdcinka( n: NazwaOdcinka ): string {
	const [ a, b ] = ODCINKI_SZESCIANU[n];
	return `${nazwyOdcinka( n ).join( " = " )}: (${a.map( ulamek ).join( ", " )}) → (${b.map( ulamek ).join( ", " )})`;
}
