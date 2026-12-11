// @project-metadata
// Path: site/client/scena-3d/rozsun-napisy.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

/** Napis do rozsunięcia: szerokość i punkt zaczepienia (środek napisu przed rozsunięciem), w pikselach. */
export type NapisDoRozsuniecia = readonly [ szerokosc: number, x: number, y: number ];

/** Środek napisu po rozsunięciu, w pikselach. */
export type SrodekNapisu = readonly [ x: number, y: number ];

/**
 * Rozsuwa napisy na ekranie tak, żeby żadne dwa nie nachodziły na siebie — w każdym rzucie, bo działa na tym,
 * co już widać na ekranie, a nie na położeniu w przestrzeni.
 *
 * Napisy, które nachodzą na siebie, łączą się w grupę. Grupa staje w jednym rzędzie: po kolei według x punktów
 * zaczepienia (przy równych — według kolejności na liście), wyśrodkowana na średniej z punktów zaczepienia
 * i odsunięta od brzegów obszaru. Rząd szerszy niż obszar łamie się na kilka linii jedna pod drugą. Rząd może wejść
 * na inny napis — wtedy grupy się łączą i układ liczy się od nowa.
 * Grupy tylko rosną, więc po najwyżej n krokach nic już na siebie nie nachodzi.
 *
 * `obszar` — szerokość i wysokość płótna; `wysokosc` — wysokość napisu; `odstep` — najmniejsza przerwa między
 * napisami w rzędzie.
 */
export function rozsunNapisy(
	napisy: readonly NapisDoRozsuniecia[],
	obszar: readonly [ szerokosc: number, wysokosc: number ],
	wysokosc: number,
	odstep: number,
): SrodekNapisu[] {
	/** Numer grupy każdego napisu; na początku każdy jest sam. */
	const grupa = napisy.map( ( _, i ) => i );
	let srodki = uloz( napisy, grupa, obszar, wysokosc, odstep );
	for ( let krok = 0; krok < napisy.length; krok++ ) {
		const kolizje: (readonly [ number, number ])[] = [];
		srodki.forEach( ( [ xi, yi ], i ) => {
			for ( let j = i + 1; j < srodki.length; j++ ) {
				const [ xj = 0, yj = 0 ] = srodki[j] ?? [];
				if ( grupa[i] === grupa[j] ) continue;
				const polowy = ( ( napisy[i]?.[0] ?? 0 ) + ( napisy[j]?.[0] ?? 0 ) ) / 2;
				if ( Math.abs( xi - xj ) < polowy + odstep && Math.abs( yi - yj ) < wysokosc ) kolizje.push( [ i, j ] );
			}
		} );
		if ( kolizje.length === 0 ) break;
		for ( const [ i, j ] of kolizje ) polacz( grupa, i, j );
		srodki = uloz( napisy, grupa, obszar, wysokosc, odstep );
	}
	return srodki;
}

/** Łączy grupy napisów `i` i `j`: wszyscy z grupy `j` przechodzą do grupy `i`. */
function polacz( grupa: number[], i: number, j: number ): void {
	const z = grupa[j], na = grupa[i];
	if ( z === undefined || na === undefined || z === na ) return;
	grupa.forEach( ( g, k ) => {
		if ( g === z ) grupa[k] = na;
	} );
}

/**
 * Układa każdą grupę w rzędzie (pojedynczy napis to rząd jednego) i odsuwa rzędy od brzegów obszaru. Rząd, który
 * nie mieści się w szerokości obszaru, łamie się na linie (po kolei, ile się zmieści), ułożone jedna pod drugą.
 */
function uloz(
	napisy: readonly NapisDoRozsuniecia[],
	grupa: readonly number[],
	[ szerokoscObszaru, wysokoscObszaru ]: readonly [ number, number ],
	wysokosc: number,
	odstep: number,
): SrodekNapisu[] {
	const srodki: SrodekNapisu[] = napisy.map( ( [ , x, y ] ) => [ x, y ] );
	const czlonkowie = new Map<number, number[]>();
	grupa.forEach( ( g, i ) => czlonkowie.set( g, [ ...( czlonkowie.get( g ) ?? [] ), i ] ) );
	for ( const lista of czlonkowie.values() ) {
		const kolejno = [ ...lista ].sort( ( a, b ) => ( napisy[a]?.[1] ?? 0 ) - ( napisy[b]?.[1] ?? 0 ) || a - b );
		const srednia = ( k: 1 | 2 ) => kolejno.reduce( ( s, i ) => s + ( napisy[i]?.[k] ?? 0 ), 0 ) / kolejno.length;
		// linie: po kolei tyle napisów, ile zmieści się w szerokości obszaru (co najmniej jeden)
		const linie: { napisy: number[]; szerokosc: number }[] = [];
		for ( const i of kolejno ) {
			const w = napisy[i]?.[0] ?? 0;
			const ostatnia = linie[linie.length - 1];
			if ( ostatnia !== undefined && ostatnia.szerokosc + odstep + w <= szerokoscObszaru ) {
				ostatnia.napisy.push( i );
				ostatnia.szerokosc += odstep + w;
			} else linie.push( { napisy: [ i ], szerokosc: w } );
		}
		// blok linii w całości wewnątrz obszaru, jeśli się mieści
		const blok = linie.length * wysokosc + ( linie.length - 1 ) * odstep;
		const gora = przytnij( srednia( 2 ) - blok / 2, 0, wysokoscObszaru - blok );
		linie.forEach( ( linia, l ) => {
			let x = przytnij( srednia( 1 ) - linia.szerokosc / 2, 0, szerokoscObszaru - linia.szerokosc );
			const y = gora + l * ( wysokosc + odstep ) + wysokosc / 2;
			for ( const i of linia.napisy ) {
				const w = napisy[i]?.[0] ?? 0;
				srodki[i] = [ x + w / 2, y ];
				x += w + odstep;
			}
		} );
	}
	return srodki;
}

/** Wartość w przedziale [dolna, gorna]; gdy przedział jest pusty (rząd szerszy niż obszar) — jego środek. */
const przytnij = ( v: number, dolna: number, gorna: number ): number => dolna > gorna ? ( dolna + gorna ) / 2 : Math.min( gorna, Math.max( dolna, v ) );
