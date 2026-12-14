// @project-metadata
// Path: site/routes/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import Kanwa3D from "@/site/client/Kanwa3D.island.tsx";
import { ChudaStopka } from "@/site/layout/Drogowskaz.section.tsx";
import { menuStrony } from "@/web/guidebar-shell.tsx";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const menu = menuStrony( { pos: "A", name: "🧊D3", tag: "1.0" } );

export default function WebPage() {
	return (
		<main class="page">
			<Kanwa3D elements={[ "bryly-platonskie", "punkty", "odcinki", "scianki" ]} range={1.5} />
			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
