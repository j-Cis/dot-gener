// @project-metadata
// Path: site/routes/notebooks/generator-dot/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOProgramie from "@/site/layout/SekcjaOProgramie.section.tsx";

import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "C2", name: "Generator Dot", tag: "3.2" } );

export default function WebPage() {
	return (
		<main class="page">
			<SekcjaOProgramie numer="3.2:." tytul={`LEKTURA O "dot-gener"`} />
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
