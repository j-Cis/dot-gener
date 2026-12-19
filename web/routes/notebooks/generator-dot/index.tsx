// @project-metadata
// Path: web/routes/notebooks/generator-dot/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOProgramie from "@/projects/site/main/SekcjaOProgramie.fragment.tsx";

import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "C2", name: "Generator Dot", tag: "3.2" } );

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
