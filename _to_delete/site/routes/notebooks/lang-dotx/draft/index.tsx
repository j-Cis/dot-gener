// @project-metadata
// Path: site/routes/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

import { Box, P, powtorz, Row, Table, Title } from "@/site/widget/_ANY.ts";
import { tec, tecs } from "@/site/screen/Tec.render.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "D", name: "??", tag: "3.3.1" } );

export default function WebPage() {
	return (
		<main class="page">
			<Table cols={powtorz(2, "max")} rows={powtorz(2, "auto")} gapX="0.5rem" gapY="0.5rem">
				<Row row={1} headerShow="N" headerLabel={<>PĘTLE</>} headerDisplay="center" />
				<Box start={[ 1, 2 ]} headerShow="W" headerLabel={<>RUST</>} headerDisplay={[ "center", -90 ]}>
					{tecs("rust")`
let mut count = 1;
loop {
  println!("Hello World!");
  if count == 3 {
    break;
  }
  count += 1;
}
					`}
					
			<hr />
					{tecs("rust")`
let mut count = 1;
let result = loop {
  println!("Hello World!");
  if count == 3 {
    break count;
  }
  count += 1;
};
println!("The loop stopped at: {}", result);
					`}
				</Box>
				<Box start={[ 2, 2 ]} headerShow="W" headerLabel={<>RUST</>} headerDisplay={[ "center", -90 ]}>
					
				</Box>
			</Table>
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
