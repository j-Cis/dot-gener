// @project-metadata
// Path: site/client/elementy-3d/wspolne/wybor.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useState } from "preact/hooks";

/**
 * Wybór w menu znaczników: zbiór wybranych, przełączenie jednego i pokazanie albo schowanie całej listy (grupy,
 * wszystkich). Każda zmiana tworzy nowy zbiór, więc efekty zależne od wyboru widzą ją od razu.
 */
export function useWybor<T>(): readonly [ wybrane: ReadonlySet<T>, przelacz: ( n: T ) => void, ustaw: ( lista: readonly T[], pokaz: boolean ) => void ] {
	const [ wybrane, setWybrane ] = useState<ReadonlySet<T>>( () => new Set() );
	const przelacz = ( n: T ) =>
		setWybrane( ( w ) => {
			const nowe = new Set( w );
			if ( nowe.has( n ) ) nowe.delete( n );
			else nowe.add( n );
			return nowe;
		} );
	const ustaw = ( lista: readonly T[], pokaz: boolean ) =>
		setWybrane( ( w ) => {
			const nowe = new Set( w );
			for ( const n of lista ) {
				if ( pokaz ) nowe.add( n );
				else nowe.delete( n );
			}
			return nowe;
		} );
	return [ wybrane, przelacz, ustaw ];
}
