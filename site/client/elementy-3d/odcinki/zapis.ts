// @project-metadata
// Path: site/client/elementy-3d/odcinki/zapis.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type NazwaOdcinka, ODCINKI_SZESCIANU } from "@/site/common/geom3d/odcinki-szescianu.ts";
import { ulamek } from "@/site/client/elementy-3d/punkty/zapis.ts";

/** Tekst znacznika i napisu na scenie: nazwa i inne nazwy tego odcinka (bez nazw odwrotnych), np. „wzy⁻⁺⁺ oct = tzy⁺⁺⁺ oct”. */
export function tekstOdcinka( n: NazwaOdcinka ): string {
	return [ n, ...ODCINKI_SZESCIANU[n][3] ].join( " = " );
}

/** Opis po najechaniu: wszystkie nazwy, także odwrotne, i końce, np. „wz⁻ = uz⁻: (1, −1, −1) → (−1, 1, −1)”. */
export function opisOdcinka( n: NazwaOdcinka ): string {
	const [ a, b, , takze, odwrotnie ] = ODCINKI_SZESCIANU[n];
	return `${[ n, ...takze, ...odwrotnie ].join( " = " )}: (${a.map( ulamek ).join( ", " )}) → (${b.map( ulamek ).join( ", " )})`;
}
