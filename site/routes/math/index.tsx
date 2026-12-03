// @project-metadata
// Path: site/routes/math/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOWzorach from "@/site/layout/SekcjaOWzorach.section.tsx";
import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";

import { menuStrony } from "@/web/guidebar-shell.tsx";
/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "B", name: "🧮Wzory", tag: "2.0" } );

export default function WebPage() {
	return (
		<main class="page">
			<SekcjaOWzorach numer="2.0:." tytul={`LEKTURA O WZORACH`} />
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
