// @project-metadata
// Path: web/routes/notebooks/lang-loci/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjeOLOCI from "@/projects/site/main/SekcjeOLOCI.fragments.tsx";
import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "C4", name: "O LOCI", tag: "3.4" } );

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
