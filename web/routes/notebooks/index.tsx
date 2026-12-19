// @project-metadata
// Path: web/routes/notebooks/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "C", name: "📚Składniki", tag: "3.0" } );

export default function WebPage() {
	return (
		<main class="page">
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
