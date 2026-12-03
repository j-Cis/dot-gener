// @project-metadata
// Path: site/routes/notebooks/framework/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOLekturze from "@/site/layout/SekcjaOLekturze.section.tsx";

import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "C1", name: "Framework", tag: "3.1" } );

export default function WebPage() {
	return (
		<main class="page">
			<SekcjaOLekturze numer="3.1:." tytul={`LEKTURA O LEKTURZE`} />
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
