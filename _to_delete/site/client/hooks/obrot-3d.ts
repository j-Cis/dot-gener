// @project-metadata
// Path: site/client/hooks/obrot-3d.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { useRef } from "preact/hooks";
import { Matrix4, Vector3 } from "three";
import { obrotZ, orientacjaDomyslna, osIKat, pochylenie, przyciagnij, wUkladzieSwiata } from "@/site/client/scena-3d/orientacja.ts";

/**
 * Obracanie sceny przeciąganiem — zachowanie jak w Desmos 3D:
 * - ruch poziomy kręci światem wokół jego osi Z („karuzela”), pionowy pochyla go wokół poziomej osi ekranu;
 *   pełna szerokość (wysokość) sceny to obrót o π;
 * - ruch wyraźnie poziomy (ponad 2 razy większy) albo wyraźnie pionowy obraca tylko w jednym kierunku;
 * - kąty bliskie pełnym ćwiartkom są przyciągane (orientacja.ts);
 * - puszczenie w ruchu zostawia scenę w obrocie (bez wygasania), aż do następnego dotknięcia;
 *   prędkość jest ograniczona do 240°/s, a pauza dłuższa niż 50 ms przed puszczeniem zatrzymuje obrót.
 */

const MAX_PREDKOSC = 240 * Math.PI / 180;
/** Najmniejsza prędkość obrotu po puszczeniu (rad/s); palcem trudniej o płynny ruch, więc próg jest wyższy. */
const MIN_PREDKOSC: Readonly<Record<string, number>> = { mouse: 5 * Math.PI / 180, pen: 5 * Math.PI / 180, touch: 40 * Math.PI / 180 };
/** Pauza (ms) przed puszczeniem, po której scena się nie obraca dalej. */
const PAUZA = 50;
/** Próg przyciągania (rad): palcem większy. */
const PROG_PRZYCIAGANIA: Readonly<Record<string, number>> = { mouse: 0.03, pen: 0.03, touch: 0.06 };

interface Przeciaganie {
	readonly id: number;
	readonly typ: string;
	x: number;
	y: number;
	/** Czas ostatniego ruchu (ms, timeStamp zdarzenia). */
	czas: number;
	/** Kierunek obrotu poziomego, ustalany przy pierwszym ruchu. */
	kierunek: 1 | -1 | null;
}

export interface OpcjeObrotu3D {
	/** Element sceny: od niego zależy rozmiar i tam łapiemy wskaźnik. */
	readonly element: { readonly current: HTMLElement | null };
	/** Bieżące zniekształcenie perspektywy. */
	readonly perspektywa: () => number;
	/** Po każdej zmianie obrotu — zaplanuj klatkę. */
	readonly zmiana: () => void;
}

export interface Obrot3D {
	/** Bieżąca orientacja świata (Matrix4, sam obrót). */
	readonly obrot: { readonly current: Matrix4 };
	/** Ustawia orientację i zatrzymuje obrót. */
	readonly ustaw: ( m: Matrix4 ) => void;
	/** Zatrzymuje obrót po puszczeniu. */
	readonly zatrzymaj: () => void;
	readonly handlers: {
		readonly onPointerDown: ( e: PointerEvent ) => void;
		readonly onPointerMove: ( e: PointerEvent ) => void;
		readonly onPointerUp: ( e: PointerEvent ) => void;
		readonly onPointerCancel: ( e: PointerEvent ) => void;
	};
}

export function useObrot3D( { element, perspektywa, zmiana }: OpcjeObrotu3D ): Obrot3D {
	const obrot = useRef( orientacjaDomyslna() );
	/** Orientacja bez przyciągania — od niej liczymy kolejne ruchy, żeby przyciąganie nie „kleiło” sceny. */
	const surowy = useRef( obrot.current.clone() );
	const os = useRef( new Vector3( 0, 0, 1 ) );
	const predkosc = useRef( 0 );
	const reka = useRef<Przeciaganie | null>( null );
	const petla = useRef<number | null>( null );

	const zatrzymaj = () => {
		predkosc.current = 0;
		if ( petla.current !== null ) cancelAnimationFrame( petla.current );
		petla.current = null;
	};

	const ustaw = ( m: Matrix4 ) => {
		zatrzymaj();
		obrot.current.copy( m );
		surowy.current.copy( m );
		zmiana();
	};

	/** Obrót po puszczeniu: co klatkę obrót o prędkość × czas wokół zapamiętanej osi (w układzie świata). */
	const krec = () => {
		let poprzedni = performance.now();
		const klatka = ( teraz: number ) => {
			const dt = Math.min( 0.1, ( teraz - poprzedni ) / 1000 );
			poprzedni = teraz;
			if ( predkosc.current === 0 ) {
				petla.current = null;
				return;
			}
			obrot.current.multiply( new Matrix4().makeRotationAxis( os.current, predkosc.current * dt ) );
			surowy.current.copy( obrot.current );
			zmiana();
			petla.current = requestAnimationFrame( klatka );
		};
		petla.current = requestAnimationFrame( klatka );
	};

	/**
	 * Kierunek obrotu poziomego, jak w Desmos: gdy oś Z świata jest mniej więcej w płaszczyźnie ekranu, zależy od tego,
	 * czy jest odwrócona; gdy patrzymy prawie wzdłuż niej (z góry lub z dołu), od tego, w której połowie ekranu
	 * zaczęto ciągnąć — wtedy obrót podąża za ręką jak tarcza.
	 */
	const kierunek = ( y: number, wysokosc: number ): 1 | -1 => {
		const z = new Vector3( 0, 0, 1 ).applyMatrix4( obrot.current );
		const prog = 0.2 + 0.032 * ( perspektywa() - 1 );
		if ( Math.abs( z.x ) < prog ) return z.z < 0 ? -1 : 1;
		const s = z.x > 0 ? -1 : 1;
		return y <= wysokosc / 2 ? ( s === 1 ? -1 : 1 ) : s;
	};

	const onPointerDown = ( e: PointerEvent ) => {
		if ( reka.current !== null || e.button !== 0 ) return;
		zatrzymaj();
		element.current?.setPointerCapture( e.pointerId );
		reka.current = { id: e.pointerId, typ: e.pointerType, x: e.clientX, y: e.clientY, czas: e.timeStamp, kierunek: null };
		surowy.current.copy( obrot.current );
	};

	const onPointerMove = ( e: PointerEvent ) => {
		const r = reka.current, el = element.current;
		if ( r === null || el === null || e.pointerId !== r.id ) return;
		const dx = e.clientX - r.x, dy = e.clientY - r.y;
		if ( dx === 0 && dy === 0 ) return;
		r.x = e.clientX;
		r.y = e.clientY;
		const wysokosc = el.clientHeight || 1;
		r.kierunek ??= kierunek( e.clientY - el.getBoundingClientRect().top, wysokosc );

		const karuzela = obrotZ( dx / ( el.clientWidth || 1 ) * Math.PI * r.kierunek );
		const kat = dy / wysokosc * Math.PI;
		const pion = wUkladzieSwiata( surowy.current, pochylenie( kat ) );
		const ax = Math.abs( dx ), ay = Math.abs( dy );
		if ( ay > 2 * ax ) surowy.current.multiply( pion );
		else if ( ax > 2 * ay ) surowy.current.multiply( karuzela );
		else surowy.current.multiply( pion ).multiply( karuzela );
		obrot.current.copy( przyciagnij( surowy.current, PROG_PRZYCIAGANIA[r.typ] ) );

		// prędkość do obrotu po puszczeniu: tylko składowa przeważająca
		const [ osRuchu, katRuchu ] = osIKat( ay > ax ? wUkladzieSwiata( obrot.current, pochylenie( kat ) ) : karuzela );
		const dt = ( e.timeStamp - r.czas ) / 1000;
		r.czas = e.timeStamp;
		os.current.copy( osRuchu );
		predkosc.current = dt > 0 ? Math.min( MAX_PREDKOSC, katRuchu / dt ) : 0;
		if ( predkosc.current < ( MIN_PREDKOSC[r.typ] ?? 0 ) ) predkosc.current = 0;
		zmiana();
	};

	const onPointerUp = ( e: PointerEvent ) => {
		const r = reka.current;
		if ( r === null || e.pointerId !== r.id ) return;
		reka.current = null;
		if ( r.czas + PAUZA < e.timeStamp ) predkosc.current = 0;
		if ( predkosc.current !== 0 ) krec();
	};

	return { obrot, ustaw, zatrzymaj, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}
