// @project-metadata
// Path: code/Drogowskaz.fragment.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

// Menu u góry strony robi teraz framework: web/guidebar-shell.tsx (z eksportów `menu` w index.tsx stron).

import { FootBar } from "@/projects/site/main/ui/FootBar.element.tsx";

export function ChudaStopka() {
	return (
		<FootBar
			items={[
				{ name: "GitHub", href: "https://github.com/j-Cis/dot-gener" },
				{ name: "Facebook", href: "https://www.facebook.com/Cisowski/" },
				{ name: "j-cis.github.io/dot-gener", href: "https://j-cis.github.io/dot-gener/" },
				{ name: ".", href: "http://localhost:8000/" },
			]}
		/>
	);
}
