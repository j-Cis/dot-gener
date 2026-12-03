// @project-metadata
// Path: site/routes/notebooks/lang-loci/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjeOLOCI from "@/site/layout/SekcjeOLOCI.sections.tsx";
import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "C4", name: "O LOCI", tag: "3.4" } );

export default function WebPage() {
	return (
		<main class="page">
			<SekcjeOLOCI numer="3.4:." tytul={`LEKTURA O LOCI`} />
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
