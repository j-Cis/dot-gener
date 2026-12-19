// @project-metadata
// Path: code/elementy-3d/bryly-platonskie/stan.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { Blokada, NazwaOsi } from "@/projects/site/mods/d3/geom/osie.ts";
import type { Podzial } from "@/projects/site/mods/d3/geom/podzial-scian.ts";
import type { RodzajWezla } from "@/projects/site/mods/d3/geom/wezly.ts";

/** Co ustawia suwak przy podziale ścian: wysokość czubka albo długość boku piramidy (belki od czubka do podstawy). */
export type MiaraSuwaka = "wysokosc" | "bok";

export const MIARY_SUWAKA = [ "wysokosc", "bok" ] as const satisfies readonly MiaraSuwaka[];

/** Ustawienia jednej bryły w panelu. */
export interface StanBryly {
	readonly widoczna: boolean;
	/** 1. blokada: węzeł jakiego rodzaju trafia na koniec „+” której osi. Ta oś staje się osią obrotu bryły. */
	readonly pierwszy: readonly [ rodzaj: RodzajWezla, os: NazwaOsi ];
	/** 2. blokada: rodzaj węzła i oś albo płaszczyzna, na której ma leżeć; null — obrót ustala suwak. */
	readonly drugi: readonly [ rodzaj: RodzajWezla, blokada: Blokada | null ];
	/** Numer ułożenia, gdy 2. blokadę spełnia kilka różnych ułożeń. */
	readonly wariant: number;
	/** Obrót wokół osi 1. blokady w stopniach — używany, gdy 2. blokada nie ustala obrotu. */
	readonly obrot: number;
	/** Podział ścian albo null (bez podziału). */
	readonly podzial: Podzial | null;
	/** Wysokość wklęsła (czubki do środka bryły) zamiast wypukłej. */
	readonly wklesla: boolean;
	/**
	 * Wysokości w długościach krawędzi bryły bazowej, osobno dla wypukłej i wklęsłej. Zapamiętujemy zawsze wysokość —
	 * także gdy suwak ustawia długość boku (wtedy wysokość z niej wyliczamy).
	 */
	readonly wysokosci: readonly [ wypukla: number, wklesla: number ];
	/** Co ustawia suwak: wysokość albo długość boku. */
	readonly miara: MiaraSuwaka;
}

export const STAN_POCZATKOWY_BRYLY: StanBryly = {
	widoczna: false,
	pierwszy: [ "wierzcholek", "z" ],
	drugi: [ "wierzcholek", null ],
	wariant: 0,
	obrot: 0,
	podzial: null,
	wklesla: false,
	wysokosci: [ 0, 0 ],
	miara: "wysokosc",
};
