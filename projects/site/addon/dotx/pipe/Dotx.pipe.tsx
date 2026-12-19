// @project-metadata
// Path: code/screen/Dotx.pipe.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { type ComponentChildren, Fragment, toChildArray, type VNode } from "preact";
import { type AnchorDir, isAnchorDir } from "@/projects/site/mock/compass.ts";
import type {
	ClusterModel,
	DotxMode,
	EdgeAttrs,
	FlowDir,
	FlowMode,
	GraphAttrs,
	GraphModel,
	NodeAttrs,
	PositionedGraph,
	ScopeAttrs,
} from "@/projects/site/addon/dotx/lang/model.ts";
import { layoutGraph } from "@/projects/site/addon/dotx/lang/layout.ts";
import type { CanvasDrawContext } from "@/projects/site/main/context/draw-context-canvas.ts";
import { renderDotxSvg } from "@/projects/site/addon/dotx/pipe/render-svg.tsx";
import { drawDotxCanvas } from "@/projects/site/addon/dotx/pipe/render-canvas.ts";

/**
 * Znaczniki DOTX do szablonów. Okno daje VectorViewport, a graf jest jego dzieckiem:
 *
 *   <VectorViewport renderer="SVG" sourceFormat="DOTX" height="360px">
 *     <Dotx mode="digraph">
 *       <N id="A" />
 *       <E from="A" to="B" />
 *     </Dotx>
 *   </VectorViewport>
 *
 * Znaczniki same nic nie rysują: dotxModelZJsx czyta je i liczy układ (site/common/lang/dotx),
 * a rysuje dotxSvg albo dotxCanvas (części w site/screen/dotx/).
 */

export interface TNProps extends NodeAttrs {
	id: string;
}
export interface TEProps extends EdgeAttrs {
	id: string;
}
export interface TGProps extends GraphAttrs {
	id: string;
}
export interface NProps extends NodeAttrs {
	id: string;
	use?: string;
}
export interface EProps extends EdgeAttrs {
	/** Format: "idWęzła" lub "idWęzła:kierunek" (np. "A:KE", "A:TL"). */
	from: string;
	to: string;
	fromPort?: string;
	toPort?: string;
	use?: string;
}
export interface GProps extends ScopeAttrs {
	id?: string;
	use?: string;
	children?: ComponentChildren;
}
export interface BProps extends ScopeAttrs {
	children?: ComponentChildren;
}
export interface FProps {
	dir?: FlowDir;
	mode?: FlowMode;
	nodes?: string[];
	by?: string;
	values?: (string | number)[];
	range?: [ number, number ];
	reverse?: boolean;
}
/** Korzeń grafu: rodzaj grafu, atrybuty domyślne i dzieci (N, E, G, B, F, TN, TE, TG). */
export interface DotxProps extends ScopeAttrs {
	mode?: DotxMode;
	children?: ComponentChildren;
}

export function TN( _props: TNProps ) {
	return null;
}
export function TE( _props: TEProps ) {
	return null;
}
export function TG( _props: TGProps ) {
	return null;
}
export function N( _props: NProps ) {
	return null;
}
export function E( _props: EProps ) {
	return null;
}
export function G( _props: GProps ) {
	return null;
}
export function B( _props: BProps ) {
	return null;
}
export function F( _props: FProps ) {
	return null;
}

interface Templates {
	node: Map<string, NodeAttrs>;
	edge: Map<string, EdgeAttrs>;
	graph: Map<string, GraphAttrs>;
}

function parseNodeRef( ref: string ): { id: string; dir?: AnchorDir } {
	const [ id = ref, rawDir ] = ref.split( ":" );
	if ( rawDir && isAnchorDir( rawDir ) ) return { id, dir: rawDir };
	return { id };
}

function collect(
	children: ComponentChildren,
	scope: { node: NodeAttrs; edge: EdgeAttrs; graph: GraphAttrs },
	state: {
		model: GraphModel;
		templates: Templates;
		cluster?: ClusterModel;
		blockId?: string;
		seq: number;
	},
) {
	for ( const child of toChildArray( children ) ) {
		if ( !child || typeof child !== "object" || !( "type" in child ) ) continue;
		const vnode = child as VNode<unknown>;
		const type: unknown = vnode.type;
		const props: unknown = vnode.props;

		if ( type === Fragment ) {
			const { children: inner } = vnode.props as { children?: ComponentChildren };
			collect( inner, scope, state );
		} else if ( type === TN ) {
			const { id, ...attrs } = props as TNProps;
			state.templates.node.set( id, attrs );
		} else if ( type === TE ) {
			const { id, ...attrs } = props as TEProps;
			state.templates.edge.set( id, attrs );
		} else if ( type === TG ) {
			const { id, ...attrs } = props as TGProps;
			state.templates.graph.set( id, attrs );
		} else if ( type === N ) {
			const { id, use, ...attrs } = props as NProps;
			const tpl = use ? state.templates.node.get( use ) : undefined;
			const mergedValues = ( scope.node.values || tpl?.values || attrs.values ) ? { ...scope.node.values, ...tpl?.values, ...attrs.values } : undefined;
			state.model.nodes.push( {
				id,
				attrs: {
					...scope.node,
					...tpl,
					...attrs,
					...( mergedValues ? { values: mergedValues } : {} ),
				},
				...( state.cluster ? { clusterId: state.cluster.id } : {} ),
				...( state.blockId ? { blockId: state.blockId } : {} ),
			} );
			state.cluster?.nodeIds.push( id );
		} else if ( type === E ) {
			const { from, to, fromPort, toPort, use, ...attrs } = props as EProps;
			const tpl = use ? state.templates.edge.get( use ) : undefined;
			const f = parseNodeRef( from );
			const t = parseNodeRef( to );
			state.model.edges.push( {
				from: f.id,
				to: t.id,
				...( f.dir !== undefined ? { fromDir: f.dir } : {} ),
				...( t.dir !== undefined ? { toDir: t.dir } : {} ),
				...( fromPort !== undefined ? { fromPort } : {} ),
				...( toPort !== undefined ? { toPort } : {} ),
				attrs: { ...scope.edge, ...tpl, ...attrs },
			} );
		} else if ( type === G ) {
			const { id, use, node, edge, graph, children: inner } = vnode.props as GProps;
			const tpl = use ? state.templates.graph.get( use ) : undefined;
			const cluster: ClusterModel = {
				id: id ?? `anon_${++state.seq}`,
				attrs: { ...scope.graph, ...tpl, ...graph },
				nodeIds: [],
			};
			state.model.clusters.push( cluster );
			collect(
				inner,
				{
					node: { ...scope.node, ...node },
					edge: { ...scope.edge, ...edge },
					graph: cluster.attrs,
				},
				{ ...state, cluster },
			);
		} else if ( type === B ) {
			const { node, edge, graph, children: inner } = vnode.props as BProps;
			collect(
				inner,
				{
					node: { ...scope.node, ...node },
					edge: { ...scope.edge, ...edge },
					graph: { ...scope.graph, ...graph },
				},
				{ ...state, blockId: `block_${++state.seq}` },
			);
		} else if ( type === F ) {
			const {
				dir = "horizontal",
				mode = "line",
				nodes,
				by,
				values,
				range,
				reverse,
			} = vnode.props as FProps;
			state.model.flows.push( {
				dir,
				mode,
				...( nodes !== undefined ? { nodes } : {} ),
				...( by !== undefined ? { by } : {} ),
				...( values !== undefined ? { values } : {} ),
				...( range !== undefined ? { range } : {} ),
				...( reverse !== undefined ? { reverse } : {} ),
			} );
		}
	}
}

/** Korzeń grafu. Sam nic nie rysuje: czyta go dotxModelZJsx. */
export function Dotx( _props: DotxProps ) {
	return null;
}

/** Źródło JSX (dzieci VectorViewport) → graf z wyliczonym układem. Oczekuje dokładnie jednego <Dotx>. */
export function dotxModelZJsx( zrodlo: ComponentChildren ): PositionedGraph {
	const korzenie = toChildArray( zrodlo ).filter( ( d ): d is VNode => {
		if ( typeof d === "object" ) return true;
		if ( String( d ).trim() === "" ) return false;
		throw new Error( `DOTX: tekst „${String( d ).trim()}” w źródle — tu jest tylko znacznik <Dotx>` );
	} );
	const [ korzen ] = korzenie;
	if ( korzenie.length !== 1 || korzen === undefined || korzen.type !== Dotx ) {
		throw new Error( `DOTX: źródło to jeden znacznik <Dotx>, jest: ${korzenie.length} element(y), pierwszy: ${nazwa( korzen )}` );
	}
	const { mode = "digraph", node = {}, edge = {}, graph = {}, children } = korzen.props as DotxProps;
	const model: GraphModel = {
		mode,
		attrs: graph,
		nodes: [],
		edges: [],
		clusters: [],
		flows: [],
	};
	collect(
		children,
		{ node, edge, graph },
		{
			model,
			templates: { node: new Map(), edge: new Map(), graph: new Map() },
			seq: 0,
		},
	);
	return layoutGraph( model );
}

/** Graf z wyliczonym układem → SVG. */
export function dotxSvg( g: PositionedGraph ) {
	return renderDotxSvg( g );
}

/** Graf z wyliczonym układem → Canvas; `dane` to graf. */
export function dotxCanvas( c: CanvasDrawContext ): void {
	drawDotxCanvas( c );
}

/** Nazwa znacznika do komunikatów. */
function nazwa( v: VNode | undefined ): string {
	if ( v === undefined ) return "brak";
	if ( typeof v.type === "string" ) return `<${v.type}>`;
	return `<${( v.type as { name?: string } ).name || "?"}>`;
}
