// @project-metadata
// Path: web/routes/notebooks/framework/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOLekturze from "@/projects/site/main/SekcjaOLekturze.fragment.tsx";

import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "C1", name: "Framework", tag: "3.1" } );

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
