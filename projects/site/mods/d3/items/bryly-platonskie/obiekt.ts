// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/obiekt.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import {
	BackSide,
	BufferGeometry,
	Color,
	CylinderGeometry,
	Float32BufferAttribute,
	FrontSide,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	SphereGeometry,
	Vector3,
} from "three";
import type { Wieloscian } from "@/projects/site/mods/d3/geom/wieloscian-wypukly.ts";
import type { Wektor3 } from "@/projects/site/mods/d3/geom/wektor3.ts";
import {
	JASNOSC_BELEK,
	JASNOSC_KUL,
	JASNOSC_SCIAN_GWIAZDY,
	KRYCIE_SCIAN,
	ODCIEN_KOTWICY_1,
	ODCIEN_KOTWICY_2,
	PROMIEN_BELKI,
	PROMIEN_KULI,
	type PrzesuniecieHSL,
} from "@/projects/site/mods/d3/items/bryly-platonskie/dane.ts";

/**
 * Obiekt three.js bryły (także po podziale ścian): węzły to kule, krawędzie — belki (walce), ściany — przezroczyste
 * płaty o regulowanym kryciu. Kule mają odcień jaśniejszy, a belki ciemniejszy niż kolor bryły (dane.ts); węzły
 * zakotwiczone — jeszcze inny. Kule dzielą jedną geometrię, ale każda ma własny materiał, żeby `kotwice` mogło zmienić
 * kolor pojedynczego węzła. Belki dzielą geometrię i materiał. Ściany nie zapisują głębi, więc nie zasłaniają belek
 * leżących za nimi, dopóki są przezroczyste.
 */
export interface ObiektBryly {
	readonly grupa: Group;
	/**
	 * Oznacza kolorem punkty zakotwiczone (w układzie bryły): pierwszy i (gdy jest) drugi. Jeśli w punkcie stoi kula
	 * węzła, zmienia jej kolor; jeśli nie (np. środek ściany bez podziału) — pokazuje tam osobny znacznik.
	 * Pozostałe kule wracają do zwykłego odcienia.
	 */
	readonly kotwice: ( pierwszy: Wektor3, drugi: Wektor3 | null ) => void;
	/** Ustawia krycie ścian: 0 — niewidoczne, 1 — pełne (wtedy nieprzezroczyste i zasłaniają to, co za nimi). */
	readonly krycieScian: ( krycie: number ) => void;
}

/** Odległość, poniżej której punkt zakotwiczony uznajemy za położony w węźle. */
const W_WEZLE = 1e-6;

/**
 * `gwiazda[f]` mówi, czy ściana `f` to ścianka gwiazdy (z czubka wysokości przy podziale) — takie ściany mają lekko
 * ciemniejszy kolor niż zwykłe.
 */
export function obiektBryly( bryla: Wieloscian, kolor: string, gwiazda: readonly boolean[] ): ObiektBryly {
	const punkt = ( i: number ): Wektor3 => {
		const p = bryla.wierzcholki[i];
		if ( p === undefined ) throw new Error( `obiektBryly: brak wierzchołka ${i}` );
		return p;
	};
	const grupa = new Group();
	const odcien = ( [ barwa, nasycenie, jasnosc ]: PrzesuniecieHSL ): Color => new Color( kolor ).offsetHSL( barwa, nasycenie, jasnosc );
	const material = ( c: Color ) => new MeshStandardMaterial( { color: c, roughness: 0.45, metalness: 0.1 } );
	const kolorKul = odcien( [ 0, 0, JASNOSC_KUL ] ), kolorKotwicy1 = odcien( ODCIEN_KOTWICY_1 ), kolorKotwicy2 = odcien( ODCIEN_KOTWICY_2 );
	const materialBelek = material( odcien( [ 0, 0, JASNOSC_BELEK ] ) );

	const kula = new SphereGeometry( PROMIEN_KULI, 20, 14 );
	const kule = bryla.wierzcholki.map( ( p ) => {
		const m = new Mesh( kula, material( kolorKul ) );
		m.position.set( ...p );
		grupa.add( m );
		return m;
	} );

	// walec three.js stoi wzdłuż osi Y i ma wysokość 1: skala Y = długość krawędzi, obrót z Y na kierunek krawędzi
	const walec = new CylinderGeometry( PROMIEN_BELKI, PROMIEN_BELKI, 1, 12, 1, true );
	const osWalca = new Vector3( 0, 1, 0 );
	for ( const [ a, b ] of bryla.krawedzie ) {
		const pa = new Vector3( ...punkt( a ) ), pb = new Vector3( ...punkt( b ) );
		const wzdluz = pb.clone().sub( pa );
		const m = new Mesh( walec, materialBelek );
		m.position.copy( pa ).add( pb ).multiplyScalar( 0.5 );
		m.scale.set( 1, wzdluz.length(), 1 );
		m.quaternion.setFromUnitVectors( osWalca, wzdluz.normalize() );
		grupa.add( m );
	}

	// ściany: każdy wielokąt jako wachlarz trójkątów z pierwszego wierzchołka; zwykłe i ścianki gwiazdy osobno
	const zwykle: number[] = [], gwiazdy: number[] = [];
	bryla.sciany.forEach( ( s, f ) => {
		const cel = gwiazda[f] === true ? gwiazdy : zwykle;
		for ( let i = 1; i + 1 < s.length; i++ ) for ( const j of [ s[0], s[i], s[i + 1] ] ) cel.push( ...punkt( j ?? 0 ) );
	} );
	const rodzajeScian = [ [ zwykle, new Color( kolor ) ], [ gwiazdy, odcien( [ 0, 0, JASNOSC_SCIAN_GWIAZDY ] ) ] ] as const;
	// każdy rodzaj rysujemy dwa razy: najpierw stronę tylną, potem przednią (renderOrder). W bryle wypukłej tylne ściany
	// leżą zawsze za przednimi, więc przezroczystość składa się w dobrej kolejności przy każdym kryciu
	const sciany = rodzajeScian.flatMap( ( [ pozycje, c ] ) => {
		if ( pozycje.length === 0 ) return [];
		const geometria = new BufferGeometry();
		geometria.setAttribute( "position", new Float32BufferAttribute( pozycje, 3 ) );
		return [ BackSide, FrontSide ].map( ( strona, kolejnosc ) => {
			const m = new Mesh( geometria, new MeshBasicMaterial( { color: c, transparent: true, opacity: KRYCIE_SCIAN, side: strona, depthWrite: false } ) );
			m.renderOrder = kolejnosc;
			grupa.add( m );
			return m;
		} );
	} );
	// znaczniki punktów zakotwiczonych, które nie są węzłami rysunku
	const znaczniki = [ kolorKotwicy1, kolorKotwicy2 ].map( ( c ) => {
		const m = new Mesh( kula, material( c ) );
		m.visible = false;
		grupa.add( m );
		return m;
	} );
	return {
		grupa,
		kotwice( pierwszy, drugi ) {
			for ( const m of kule ) m.material.color.copy( kolorKul );
			[ pierwszy, drugi ].forEach( ( p, k ) => {
				const znacznik = znaczniki[k];
				if ( znacznik === undefined ) return;
				znacznik.visible = false;
				if ( p === null ) return;
				const w = new Vector3( ...p );
				const kulaWezla = kule.find( ( m ) => m.position.distanceTo( w ) < W_WEZLE );
				if ( kulaWezla !== undefined ) kulaWezla.material.color.copy( k === 0 ? kolorKotwicy1 : kolorKotwicy2 );
				else {
					znacznik.position.copy( w );
					znacznik.visible = true;
				}
			} );
		},
		krycieScian( krycie ) {
			// pełne ściany są nieprzezroczyste i zapisują głębię — wtedy bryły i belki zasłaniają się poprawnie
			const pelne = krycie >= 1;
			for ( const m of sciany ) {
				if ( m.material.transparent === pelne ) m.material.needsUpdate = true;
				m.material.transparent = !pelne;
				m.material.depthWrite = pelne;
				m.material.opacity = krycie;
				m.visible = krycie > 0;
			}
		},
	};
}
