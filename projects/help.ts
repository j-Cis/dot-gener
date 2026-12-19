const Λ = 5040;
const λ = Λ / 2;

function body_hex( λ: number ): string {
	const points = [
		[ "pT_3_c", "🟣", "pT‴⁺", 1, 1, 1 ],
		[ "pT_3_a", "🟣", "pT‴⁻", -1, -1, -1 ],
		[ "pV_3_c", "🟤", "pV‴⁺", -1, 1, -1 ],
		[ "pV_3_a", "🟤", "pV‴⁻", 1, -1, 1 ],
		[ "pW_3_c", "🟡", "pW‴⁺", -1, -1, 1 ],
		[ "pW_3_a", "🟡", "pW‴⁻", 1, 1, -1 ],
		[ "pU_3_c", "⚪", "pU‴⁺", 1, -1, -1 ],
		[ "pU_3_a", "⚪", "pU‴⁻", -1, 1, 1 ],
	] as const;
	return "\nhexahedron\n" + points.map( ( [ id, hue, label, x, y, z ] ) => {
		const coords = [ x * λ, y * λ, z * λ ]
			.map( ( n ) => String( n ).padStart( 5, " " ) )
			.join( ", " );

		return `${hue}${label} (${coords})`;
	} ).join( "\n" ) + "\n";
}

function body_oct( λ: number ): string {
	const points = [
		[ "pZ_c", "🔵", "pZ⁺", 0, 0, 1 ],
		[ "pZ_a", "🔵", "pZ⁻", 0, 0, -1 ],
		[ "pY_c", "🟢", "pY⁺", 0, 1, 0 ],
		[ "pY_a", "🟢", "pY⁻", 0, -1, 0 ],
		[ "pX_c", "🔴", "pX⁺", 1, 0, 0 ],
		[ "pX_a", "🔴", "pX⁻", -1, 0, 0 ],
	] as const;

	return "\noctahedron\n" + points.map( ( [ id, hue, label, x, y, z ] ) => {
		const coords = [ x * λ, y * λ, z * λ ]
			.map( ( n ) => String( n ).padStart( 5, " " ) )
			.join( ", " );

		return `${hue}${label} (${coords})`;
	} ).join( "\n" ) + "\n";
}

function body_tet( λ: number ): string {
	const tetrahedra = [
		[ "pT⁺", "🟣", [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ 1, 0, 0 ] ], [ 1, 1, 1 ] ],
		[ "pT⁻", "🟣", [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], [ 1, 1, -1 ] ],
		[ "pU⁺", "⚪", [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ -1, 0, 0 ] ], [ -1, 1, 1 ] ],
		[ "pU⁻", "⚪", [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], [ -1, -1, -1 ] ],
		[ "pV⁺", "🟤", [ [ 0, 0, 1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], [ -1, -1, 1 ] ],
		[ "pV⁻", "🟤", [ [ 0, 0, -1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], [ 1, 1, -1 ] ],
		[ "pW⁺", "🟡", [ [ 0, 0, 1 ], [ 0, -1, 0 ], [ 1, 0, 0 ] ], [ 1, -1, 1 ] ],
		[ "pW⁻", "🟡", [ [ 0, 0, -1 ], [ 0, 1, 0 ], [ -1, 0, 0 ] ], [ -1, 1, -1 ] ],
	] as const;

	const h = λ * Math.sqrt( 2 / 3 );

	return tetrahedra.map( ( [ name, hue, base, direction ], i ) => {
		const points = [
			...base.map( ( [ x, y, z ], j ) =>
				[
					`p${[ "X", "Y", "Z" ][j]}`,
					[ "🔴", "🟢", "🔵" ][j],
					x,
					y,
					z,
				] as const
			),
			[
				`p${name}`,
				hue,
				direction[0] * h / Math.sqrt( 3 ),
				direction[1] * h / Math.sqrt( 3 ),
				direction[2] * h / Math.sqrt( 3 ),
			] as const,
		];

		return `\ntetrahedron ${name}\n` + points.map(
			( [ label, color, x, y, z ] ) => {
				const coords = [ x, y, z ]
					.map( ( n ) => String( n * λ ).padStart( 10, " " ) )
					.join( ", " );

				return `${color}${label} (${coords})`;
			},
		).join( "\n" );
	} ).join( "\n" ) + "\n";
}
function body_res( λ: number ): string {
	const corners = [
		[ "🟣pT‴⁺", 1, 1, 1 ],
		[ "🟣pT‴⁻", -1, -1, -1 ],
		[ "🟤pV‴⁺", -1, 1, -1 ],
		[ "🟤pV‴⁻", 1, -1, 1 ],
		[ "🟡pW‴⁺", -1, -1, 1 ],
		[ "🟡pW‴⁻", 1, 1, -1 ],
		[ "⚪pU‴⁺", 1, -1, -1 ],
		[ "⚪pU‴⁻", -1, 1, 1 ],
	] as const;

	const faces = [
		[ "🔴pX⁺", 1, 0, 0 ],
		[ "🔴pX⁻", -1, 0, 0 ],
		[ "🟢pY⁺", 0, 1, 0 ],
		[ "🟢pY⁻", 0, -1, 0 ],
		[ "🔵pZ⁺", 0, 0, 1 ],
		[ "🔵pZ⁻", 0, 0, -1 ],
	] as const;

	const result: string[] = [];

	for ( let axis = 0; axis < 3; axis++ ) {
		const other = [ 0, 1, 2 ].filter( ( i ) => i !== axis );

		for ( const s of [ -1, 1 ] ) {
			for ( const t of [ -1, 1 ] ) {
				const a = [ 0, 0, 0 ];
				a[other[0]] = s;
				a[other[1]] = t;

				const b = [ ...a ];
				b[axis] = -1;

				const c = [ ...a ];
				c[axis] = 1;

				const key = ( p: readonly number[] ) => p.join( "," );

				const corner = ( p: number[] ) => corners.find( ( v ) => key( v.slice( 1 ) ) === key( p ) )!;

				const face = ( axis: number, sign: number ) => faces.find( ( v ) => v[axis + 1] === sign )!;

				const points = [
					corner( b ),
					corner( c ),
					face( other[0], s ),
					face( other[1], t ),
				];

				const coords = points.map(
					( [ label, x, y, z ] ) => {
						const xyz = [ x, y, z ]
							.map( ( n ) => String( n * λ / 2 ).padStart( 5, " " ) )
							.join( ", " );

						return `${label} (${xyz})`;
					},
				);

				const name = `XYZ`[axis]
					+ `${s > 0 ? "+" : "−"}${t > 0 ? "+" : "−"}`;

				result.push(
					`\ntetrahedron ${name}\n${coords.join( "\n" )}`,
				);
			}
		}
	}

	return result.join( "\n" ) + "\n";
}

console.log( body_hex( λ ) );
console.log( body_oct( λ ) );
console.log( body_tet( λ ) );
console.log( body_res( λ ) );

/*
$$
V_{\displaystyle{hex}} = \lambda^3, \quad\quad  S_{\displaystyle{hex}} = \lambda^2\\
V_{\displaystyle{oct}} = \frac{\lambda^3}{6}, \quad\quad  S_{\displaystyle{oct}} = \frac{\sqrt{3}}{8}\lambda^2\\\\
8\times V_{\displaystyle{tet}} = \frac{\sqrt{2}}{12}\lambda^3, \quad\quad
V_{\displaystyle{tet}} = \frac{\sqrt{2}}{96}\lambda^3, \quad\quad    S_{\displaystyle{tet}} =??\\\\

12\times V_{\displaystyle{res}} = V_{\displaystyle{hex}} - V_{\displaystyle{oct}} - (8\times V_{\displaystyle{tet}}), \quad\quad
12\times V_{\displaystyle{res}} = \frac{\lambda^3}{2}, \quad\quad
V_{\displaystyle{res}} = \frac{\lambda^3}{24}, \quad\quad    S_{\displaystyle{tres}} =??
$$
*/
