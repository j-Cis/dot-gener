// @project-metadata
// Path: site/routes/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "C", name: "📚Składniki", tag: "3.0" } );

export default function WebPage() {
	return (
		<main class="page">
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
