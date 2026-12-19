// @project-metadata
// Path: web/routes/math/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import SekcjaOWzorach from "@/projects/site/main/SekcjaOWzorach.fragment.tsx";
import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";

import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";
/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "B", name: "🧮Wzory", tag: "2.0" } );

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
