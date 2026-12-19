// @project-metadata
// Path: code/screen/loci/interpreter/model.ts
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import type { LOCIBodyProps } from "@/projects/site/addon/loci/lang/element/LOCIBodyElement.ts";
import type { LOCIPProps } from "@/projects/site/addon/loci/lang/element/datum/LOCIPElement.ts";
import type { LOCICsaxProps } from "@/projects/site/addon/loci/lang/element/datum/LOCICsaxElement.ts";
import type { LOCICsbiProps } from "@/projects/site/addon/loci/lang/element/datum/LOCICsbiElement.ts";
import type { LOCIFnProps } from "@/projects/site/addon/loci/lang/element/def/LOCIFnElement.ts";
import type { LOCIVarProps } from "@/projects/site/addon/loci/lang/element/def/LOCIVarElement.ts";
import type { LOCIVProps } from "@/projects/site/addon/loci/lang/element/curve/LOCIVElement.ts";
import { bodyModel, csaxPodstawowy, type ModelBody } from "@/projects/site/addon/loci/pipe/interpreter/body.ts";
import type { ModelCsax } from "@/projects/site/addon/loci/pipe/interpreter/csax.ts";
import { csbiModel, type ModelCsbi } from "@/projects/site/addon/loci/pipe/interpreter/csbi.ts";
import { type ModelP, pModel } from "@/projects/site/addon/loci/pipe/interpreter/p.ts";
import { fnModel, type ModelFn } from "@/projects/site/addon/loci/pipe/interpreter/fn.ts";
import { type ModelVar, varModel } from "@/projects/site/addon/loci/pipe/interpreter/var.ts";
import { type ModelV, vModel } from "@/projects/site/addon/loci/pipe/interpreter/v.ts";
import { sprawdzAlias, sprawdzId } from "@/projects/site/addon/loci/pipe/interpreter/check.ts";

/**
 * Interpreter LOCI dla wysp: atrybuty znaczników → model rysunku. Sprawdza błędy (postać id i aliasu,
 * powtórzone id albo alias, układ użyty przed zdefiniowaniem) i liczy geometrię. Każdy znacznik ma tu swój plik.
 */

/** Dziecko body: [znacznik, atrybuty]. */
export type Dziecko =
	| readonly [ znacznik: "p", atrybuty: LOCIPProps ]
	| readonly [ znacznik: "csax", atrybuty: LOCICsaxProps ]
	| readonly [ znacznik: "csbi", atrybuty: LOCICsbiProps ]
	| readonly [ znacznik: "fn", atrybuty: LOCIFnProps ]
	| readonly [ znacznik: "var", atrybuty: LOCIVarProps ]
	| readonly [ znacznik: "v", atrybuty: LOCIVProps ];

/** Znaczniki, które mogą być dziećmi body. */
export type ZnacznikDziecka = Dziecko[0];

/** Model całego rysunku = model body. */
export type LociModel = ModelBody;

/** Atrybuty body i jego dzieci → model. Sprawdza id i aliasy; układ musi być zdefiniowany przed użyciem. */
export function lociModel( body: LOCIBodyProps, dzieci: readonly Dziecko[] ): LociModel {
	const csax0 = csaxPodstawowy( body );
	sprawdzId( "csax", csax0.id );
	const uklady = new Map<string, ModelCsax>( [ [ csax0.id, csax0 ] ] );
	const ps: ModelP[] = [], csbis: ModelCsbi[] = [], fns: ModelFn[] = [], vars: ModelVar[] = [], vs: ModelV[] = [];
	/** Wszystkie nazwy dokumentu: id i aliasy → id. */
	const nazwy = new Map<string, string>( [ [ csax0.id, csax0.id ] ] );
	/** Punkty i układy zdefiniowane wcześniej, po id albo aliasie; brak → błąd. */
	const zrodla = {
		csax0: csax0.id,
		punkt: ( nazwa: string ) => {
			const p = ps.find( ( m ) => m.id === ( nazwy.get( nazwa ) ?? nazwa ) );
			if ( p === undefined ) throw new Error( `LOCI: "${nazwa}" — nie ma wcześniej takiego punktu p` );
			return p.polozenie;
		},
		uklad: ( nazwa: string ) => {
			const u = uklady.get( nazwy.get( nazwa ) ?? nazwa );
			if ( u === undefined ) throw new Error( `LOCI: "${nazwa}" — nie ma wcześniej takiego układu csax` );
			return u;
		},
	};
	for ( const d of dzieci ) {
		const { id, as } = d[1];
		sprawdzId( d[0], id );
		if ( nazwy.has( id ) ) throw new Error( `LOCI: id="${id}" użyte więcej niż raz` );
		nazwy.set( id, id );
		if ( as !== undefined ) {
			sprawdzAlias( d[0], id, as );
			if ( nazwy.has( as ) ) throw new Error( `LOCI: alias as="${as}" (${id}) użyty więcej niż raz` );
			nazwy.set( as, id );
		}
		switch ( d[0] ) {
			case "p": {
				const nazwa = d[1].in ?? csax0.id;
				const uklad = uklady.get( nazwy.get( nazwa ) ?? nazwa );
				if ( uklad === undefined ) throw new Error( `LOCI: p id="${d[1].id}" in="${nazwa}" — nie ma wcześniej takiego układu csax` );
				ps.push( pModel( d[1], uklad ) );
				break;
			}
			case "csax":
				throw new Error( "LOCI: csax — interpreter jeszcze nie przetwarza tego znacznika" );
			case "csbi":
				csbis.push( csbiModel( d[1] ) );
				break;
			case "fn":
				fns.push( fnModel( d[1] ) );
				break;
			case "var":
				vars.push( varModel( d[1] ) );
				break;
			case "v":
				vs.push( vModel( d[1], zrodla ) );
				break;
		}
	}
	return bodyModel( body, { csax: [ ...uklady.values() ], p: ps, csbi: csbis, fn: fns, var: vars, v: vs } );
}
