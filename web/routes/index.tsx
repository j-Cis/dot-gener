

import Kanwa3D from "@/projects/site/main/Kanwa3D.hydration.tsx";
import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

/** Miejsce strony w nawigacji (guidebar). */
export const guide = RoutesGuide( { pos: "A", name: "🧊D3", tag: "1.0" } );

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
