// @project-metadata
// Path: web/routes/notebooks/lang-dotx/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "C3", name: "O DOTX", tag: "3.3" } );

export default function WebPage() {
	return (
		<main class="page">
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
