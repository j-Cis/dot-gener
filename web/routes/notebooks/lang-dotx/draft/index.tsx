// @project-metadata
// Path: web/routes/notebooks/lang-dotx/draft/index.tsx
// Author: Jan Roman Cisowski
// ORCID: https://orcid.org/0009-0009-2907-3792
// Repository: https://github.com/j-Cis/dot-gener

import { ChudaStopka } from "@/projects/site/main/Drogowskaz.fragment.tsx";
import { RoutesGuide } from "@cis/tsx-web/routes/guidebar";

import { Title } from "@cis/tsx-web/routes/bindtitle";
import { TitleSection } from "@cis/tsx-web/elements/title";
import { P } from "@/projects/site/main/ui/_ANY.ts";
import { tec, tecs } from "@cis/tsx-web/pipes/tec";

/** Miejsce strony w menu (web/guidebar-shell.tsx). */
export const guide = RoutesGuide( { pos: "D", name: "??", tag: "3.3.1" } );

/** Szkic mikrojęzyka DOTX: dane, logika i matematyka (bez znaczników grafu, bez interpretera). */
export default function WebPage() {
	return (
		<main class="page">
			<Title prefix="3.3.1" level="h1" size="2.125rem">DOTX — szkic mikrojęzyka</Title>
			<P noindent>
				🔹 DOTX to język znaczników z atrybutami. Ma własną gramatykę, własny preprocesor i własny parser.<br />
				🔹 DOTX nie jest XML-em. Reguły XML go nie obowiązują.<br />
				🔹 Klucz DOTX: wypełnianie grafu złożonymi danymi i wynikami funkcji.<br />
				🔹 Ta strona opisuje mikrojęzyk do danych, logiki i matematyki. Znaczników grafu ({tec`Dotx`}, {tec`N`}, {tec`E`}, {tec`G`} …) tu nie ma.<br />
				🔹 Stan: koncepcja w trakcie projektowania. Opisany jest sam język, bez interpretera.
			</P>

			<TitleSection prefix="A:." title="Zasady" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 Gdzie istnieje dobry wzór, bierzemy go. Wzory: XPath 3.x (wyrażenia) i XSLT 3.0. Wymyślamy tylko tam, gdzie nie ma nic dobrego.<br />
					🔹 Redundancja (aliasy) jest dozwolona, jeśli poprawia czytelność dla człowieka.<br />
					🔹 Atrybut bez wartości jest dozwolony, np. {tec`mut`}, {tec`rut`}, {tec`put`}.<br />
					🔹 Wszystko jest jawne: co skąd wyciągamy i co gdzie wkładamy. Dzięki temu łatwo zdiagnozować, co mamy gdzie.
				</P>
			</TitleSection>

			<TitleSection prefix="B:." title="Słownik atrybutów" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 {tec`anchor`} — nadaje nową nazwę (w {tec`<let>`}).<br />
					🔹 {tec`at`} — wskazuje istniejące miejsce: nazwę, także z indeksem.<br />
					🔹 {tec`put`} — wkłada wartość: przy deklaracji, przy zmianie i w sloty rutyny.<br />
					🔹 {tec`out`} — wskazuje, gdzie trafia wynik {tec`<get>`}.<br />
					🔹 {tec`set`} — w {tec`<let rut>`} deklaruje wejścia (sloty).<br />
					🔹 {tec`ret`} — w {tec`<let rut>`} deklaruje wyjścia.<br />
					🔹 {tec`when`} — warunek.<br />
					🔹 {tec`formula`} — równanie rutyny zapisanej w jednej linii.<br />
					🔹 {tec`mut`}, {tec`rut`} — rodzaj tego, co deklarujemy albo wyciągamy.<br />
					🔹 Wartości i wyrażenia w atrybutach stoją w klamrach {tec`{…}`}. Miejsce w {tec`at`} i równanie w {tec`formula`} stoją bez klamer.
				</P>
			</TitleSection>

			<TitleSection prefix="C:." title="Deklaracja: <let>" titleLevel="h2" titleSize="1.5rem" collapsible>
				{tecs( "xml" )`
					<!-- Wartość niemutowalna (stała): samo let -->
					<let anchor="pi" put="{3.14159}" />
					<let anchor="aa" put="{(0.2, 3.1, 'abc', True, None)}" />
					<let anchor="bb" put="{[0.2, 3.1, 'abc', True, None]}" />
					<let anchor="cc" put>
					    <… … ="…" />
					    …
					</let>

					<!-- Wartość mutowalna (zmienna): let + mut -->
					<let mut anchor="pi2" put="{3.14159}" />
					<let mut anchor="dd2" />
				`}
				<P noindent>
					🔹 {tec`put`} bez wartości: wartość powstaje z treści znacznika.<br />
					🔹 Zmienna może nie mieć wartości początkowej.<br />
					🔹 Stała nie ma slotów. Próba włożenia czegoś do stałej to błąd widoczny od razu.
				</P>
			</TitleSection>

			<TitleSection prefix="D:." title="Dane" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 Napis stoi w apostrofach: {tec`'abc'`}. Wartości stałe: {tec`True`}, {tec`None`}.<br />
					🔹 Krotka {tec`( )`}, lista {tec`[ ]`}, słownik {tec`{k: v}`}.<br />
					🔹 Bryła (sztywna, każdy wymiar ma stały rozmiar): {tec`,`} dzieli elementy, {tec`;`} wiersze, {tec`|`} warstwy.<br />
					🔹 Drzewo tablic: listy w listach; każda może mieć inną długość.<br />
					🔹 Indeksy liczymy od 0.
				</P>
				{tecs( "xml" )`
					<!-- Bryła 2×2×3 — indeksowanie a[i, j, k] -->
					<let mut anchor="macierz3D" put="{[1, 2, 3; 4, 5, 6 | 7, 8, 9; 10, 11, 12]}" />

					<!-- Drzewo tablic — indeksowanie a[i][j][k] -->
					<let anchor="drzewoTablic" put="{[ [[1, 2, 3], [4, 5]], [[7], [10, 11, 12]] ]}" />

					<!-- Słownik (tu jako wynik rutyny) -->
					<let rut anchor="fWektor" set="{dx, dy}" ret="{w}" formula="w = {dx: dx, dy: dy, dlugosc: sqrt(dx^2 + dy^2)}" />

					<!-- Dostęp -->
					<get at="macierz3D[1,0,2]" out="{k}" />       <!-- bryła:  9 -->
					<get at="drzewoTablic [0][1][0]" out="{r}" /> <!-- drzewo: 4 -->
					<get at="aa.1" out="{x}" />                   <!-- krotka: 3.1 -->
				`}
			</TitleSection>

			<TitleSection prefix="E:." title="Zmiana: <set>" titleLevel="h2" titleSize="1.5rem" collapsible>
				{tecs( "xml" )`
					<set at="pi2" put="{10}" />
					<set at="macierz3D [1, 0, 2]" put="{log2(99)}" />
					<set at="w" put="{…}" when="{x - krok >= 0}" />
				`}
				<P noindent>
					🔹 {tec`<set>`} zmienia wartość w miejscu {tec`at`}. Miejsce może mieć indeks.<br />
					🔹 Zmienić można zmienną {tec`mut`}, wyjście z {tec`ret`}, a wewnątrz rutyny także jej wejście (slot).<br />
					🔹 Z {tec`when`} zmiana zachodzi tylko wtedy, gdy warunek jest spełniony.
				</P>
			</TitleSection>

			<TitleSection prefix="F:." title="Odczyt i wywołanie: <get>" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 {tec`<get>`} jawnie wyciąga coś, co zadeklarowano przez {tec`<let>`}: stałą, zmienną albo rutynę.<br />
					🔹 {tec`<get at="…" out="{…}" />`} odczytuje wartość.<br />
					🔹 {tec`<get rut at="…" put="{…}" out="{…}" />`} wywołuje rutynę. {tec`put`} wkłada wartości w sloty, {tec`out`} odbiera wyjścia.<br />
					🔹 {tec`put`} to jawna próba włożenia. Rutyna ma sloty, stała ich nie ma.<br />
					🔹 Z {tec`when`} wywołanie zachodzi tylko wtedy, gdy warunek jest spełniony.<br />
					🔹 W przykładach celem {tec`out`} jest zmienna {tec`mut`} zadeklarowana wcześniej albo wyjście z {tec`ret`}.
				</P>
				{tecs( "xml" )`
					<get rut at="fWektor" put="{3, 4}" out="{w}" />

					<let mut anchor="poprzedni" />
					<get rut at="potegaSzybka" put="{podstawa, wykladnik - 1}" out="{poprzedni}" />
				`}
			</TitleSection>

			<TitleSection prefix="G:." title="Rutyna: <let rut>" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 Rutyna to blok wykonawczy. Działa jak funkcja, procedura albo przebieg iteracyjny lub rekurencyjny.<br />
					🔹 {tec`set`} deklaruje wejścia (sloty), {tec`ret`} deklaruje wyjścia.<br />
					🔹 Zwięzła deklaracja: jedna linia z {tec`formula`}.<br />
					🔹 Pełna deklaracja: ciało z {tec`<let>`}, {tec`<set>`}, {tec`<get>`}, {tec`<match>`}, {tec`<break>`}, {tec`<continue>`}.<br />
					🔹 Rutynę można przekazać jako wartość (callback) i wywołać przez slot, do którego trafiła.
				</P>
				{tecs( "xml" )`
					<!-- Zwięzłe deklaracje -->
					<let rut anchor="fA" set="{x, y}" ret="{f}" formula="f(x, y) = exp(-(x^2 + y^2)) * sin(x^2 - y^2) + ln(1 + x^2 * y^2)" />
					<let rut anchor="fPunkt3D" set="{x, y, z}" ret="{w}" formula="w = (x + 1, y * 2, z^2 - 1)" />
					<let rut anchor="fProbki" set="{x, k}" ret="{w}" formula="w = [x, x + k, x + 2*k, (x + 2*k)^2]" />
					<let rut anchor="fWektor" set="{dx, dy}" ret="{w}" formula="w = {dx: dx, dy: dy, dlugosc: sqrt(dx^2 + dy^2)}" />

					<!-- (1a) Rutyna wielolinijkowa zwykła -->
					<let rut anchor="przesunPunkt" set="{x, y, dx, dy}" ret="{wynik}">
					    <let anchor="nx" put="{x + dx}" />
					    <let anchor="ny" put="{y + dy}" />
					    <set at="wynik" put="{nx: nx, ny: ny}" />
					</let>
				`}
			</TitleSection>

			<TitleSection prefix="H:." title="Rekurencja" titleLevel="h2" titleSize="1.5rem" collapsible>
				{tecs( "xml" )`
					<!-- (2a) Rekurencja samoistna -->
					<let rut anchor="potegaSzybka" set="{podstawa, wykladnik}" ret="{wynik}">
					    <match at="wykladnik">
					        <case when="{0}">
					            <set at="wynik" put="{1}" />
					        </case>
					        <else>
					            <let mut anchor="poprzedni" />
					            <get rut at="potegaSzybka" put="{podstawa, wykladnik - 1}" out="{poprzedni}" />
					            <set at="wynik" put="{podstawa * poprzedni}" />
					        </else>
					    </match>
					</let>
				`}
				{tecs( "xml" )`
					<!-- (3a) Rekurencja przy użyciu drugiej, pomocniczej rutyny -->
					<let rut anchor="krokPomocniczy" set="{biezacy, dodatek}" ret="{suma}" formula="suma = biezacy + dodatek" />

					<let rut anchor="sumujDoN" set="{n, acc}" ret="{wynik}">
					    <match at="n">
					        <case when="{0}">
					            <set at="wynik" put="{acc}" />
					        </case>
					        <else>
					            <let mut anchor="nowyAcc" />
					            <get rut at="krokPomocniczy" put="{acc, n}" out="{nowyAcc}" />
					            <get rut at="sumujDoN" put="{n - 1, nowyAcc}" out="{wynik}" />
					        </else>
					    </match>
					</let>
				`}
				{tecs( "xml" )`
					<!-- (3b) Rekurencja z pomocniczą rutyną przekazaną jako callback -->
					<let rut anchor="dodaj" set="{a, b}" ret="{w}" formula="w = a + b" />

					<let rut anchor="sumujDoN_cb" set="{n, acc, cb}" ret="{wynik}">
					    <match at="n">
					        <case when="{0}">
					            <set at="wynik" put="{acc}" />
					        </case>
					        <else>
					            <let mut anchor="nowyAcc" />
					            <get rut at="cb" put="{acc, n}" out="{nowyAcc}" />
					            <get rut at="sumujDoN_cb" put="{n - 1, nowyAcc, cb}" out="{wynik}" />
					        </else>
					    </match>
					</let>

					<let mut anchor="res3b" />
					<get rut at="sumujDoN_cb" put="{5, 0, dodaj}" out="{res3b}" />
				`}
			</TitleSection>

			<TitleSection prefix="I:." title="Pętle: <break> i <continue>" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 Nie ma osobnego znacznika pętli. Nie ma {tec`for`}, {tec`while`} ani {tec`do-while`}. Wszystko to robi rutyna.<br />
					🔹 Czy rutyna jest pętlą, wynika tylko z kontekstu, tak jak w słownym opisie algorytmu.<br />
					🔹 Pętlę robi się przez {tec`<continue>`} albo przez wywołanie samej siebie ({tec`<get rut>`}). Można też łączyć oba sposoby.<br />
					🔹 {tec`<break>`} kończy rutynę.<br />
					🔹 {tec`<continue>`} uruchamia następny przebieg tej samej rutyny: od początku, z bieżącymi wartościami slotów.<br />
					🔹 Dojście do końca ciała bez {tec`<continue>`} kończy rutynę.<br />
					🔹 W rutynie, która nie jest pętlą, {tec`<break>`} i {tec`<continue>`} nie mają zastosowania.
				</P>
				{tecs( "xml" )`
					<!-- (4a) Przykład użycia break -->
					<let rut anchor="szukajLimit" set="{biezacy, krok, limit}" ret="{wynik}">
					    <set at="wynik" put="{biezacy}" />
					    <let anchor="nastepny" put="{biezacy + krok}" />
					    <break when="{nastepny > limit}" />
					    <get rut at="szukajLimit" put="{nastepny, krok, limit}" out="{wynik}" />
					</let>
				`}
				{tecs( "xml" )`
					<!-- (5a) Przykład użycia continue -->
					<let rut anchor="sumujDodatnie" set="{x, krok, limit, acc}" ret="{wynik}">
					    <set at="wynik" put="{acc}" />
					    <break when="{x > limit}" />
					    <set at="x" put="{x + krok}" />
					    <continue when="{x - krok <= 0}" />
					    <get rut at="sumujDodatnie" put="{x, krok, limit, acc + (x - krok)}" out="{wynik}" />
					</let>
				`}
				<P noindent>
					🔹 (4a) dla {tec`biezacy=0, krok=2, limit=5`} daje 4: największą wartość, która nie przekracza {tec`limit`}.<br />
					🔹 (5a) dla {tec`x=-1, krok=1, limit=3, acc=0`} daje 6, czyli 1 + 2 + 3. Dla {tec`-1`} i {tec`0`} działa {tec`<continue>`}, od {tec`1`} wywołanie samej siebie.
				</P>
				{tecs( "xml" )`
					<!-- (6a) Pętla for -->
					<let rut anchor="petlaFor" set="{od, do, krok, acc}" ret="{wynik}">
					    <set at="wynik" put="{acc}" />
					    <get rut at="petlaFor" put="{od + krok, do, krok, acc + od * 2}" out="{wynik}" when="{od <= do}" />
					</let>
				`}
				{tecs( "xml" )`
					<!-- (6b) Pętla for z callbackiem -->
					<let rut anchor="krokPodwoj" set="{acc, i}" ret="{w}" formula="w = acc + i * 2" />

					<let rut anchor="petlaFor_cb" set="{od, do, krok, acc, cb}" ret="{wynik}">
					    <set at="wynik" put="{acc}" />
					    <break when="{od > do}" />
					    <let mut anchor="nowyAcc" />
					    <get rut at="cb" put="{acc, od}" out="{nowyAcc}" />
					    <get rut at="petlaFor_cb" put="{od + krok, do, krok, nowyAcc, cb}" out="{wynik}" />
					</let>

					<let mut anchor="res6b" />
					<get rut at="petlaFor_cb" put="{1, 5, 1, 0, krokPodwoj}" out="{res6b}" />
				`}
				{tecs( "xml" )`
					<!-- (7a) Pętla do while -->
					<let rut anchor="petlaDoWhile" set="{x, krok, cel}" ret="{wynik}">
					    <set at="wynik" put="{x + krok}" />
					    <get rut at="petlaDoWhile" put="{wynik, krok, cel}" out="{wynik}" when="{wynik < cel}" />
					</let>
				`}
				{tecs( "xml" )`
					<!-- (7b) Pętla do while z callbackiem -->
					<let rut anchor="zwiekszO2" set="{x}" ret="{w}" formula="w = x + 2" />

					<let rut anchor="petlaDoWhile_cb" set="{x, cel, cb}" ret="{wynik}">
					    <get rut at="cb" put="{x}" out="{wynik}" />
					    <get rut at="petlaDoWhile_cb" put="{wynik, cel, cb}" out="{wynik}" when="{wynik < cel}" />
					</let>

					<let mut anchor="res7b" />
					<get rut at="petlaDoWhile_cb" put="{0, 10, zwiekszO2}" out="{res7b}" />
				`}
				{tecs( "xml" )`
					<!-- (8a) Pętla while -->
					<let rut anchor="petlaWhile" set="{x, krok, cel}" ret="{wynik}">
					    <set at="wynik" put="{x}" />
					    <get rut at="petlaWhile" put="{x + krok, krok, cel}" out="{wynik}" when="{x < cel}" />
					</let>
				`}
				{tecs( "xml" )`
					<!-- (8b) Pętla while z callbackiem -->
					<let rut anchor="petlaWhile_cb" set="{x, cel, cb}" ret="{wynik}">
					    <set at="wynik" put="{x}" />
					    <break when="{x >= cel}" />
					    <let mut anchor="nowyX" />
					    <get rut at="cb" put="{x}" out="{nowyX}" />
					    <get rut at="petlaWhile_cb" put="{nowyX, cel, cb}" out="{wynik}" />
					</let>

					<let mut anchor="res8b" />
					<get rut at="petlaWhile_cb" put="{0, 10, zwiekszO2}" out="{res8b}" />
				`}
			</TitleSection>

			<TitleSection prefix="J:." title="Dopasowanie: <match>" titleLevel="h2" titleSize="1.5rem" collapsible>
				{tecs( "xml" )`
					<!-- (9a) Rutyna z match -->
					<let rut anchor="rozpoznajWejscie" set="{wejscie}" ret="{opis}">
					    <match at="wejscie">
					        <case when="{0}">
					            <set at="opis" put="{'zero'}" />
					        </case>
					        <case when="{1..9}">
					            <set at="opis" put="{'cyfra'}" />
					        </case>
					        <case when="{x: v, y: 0}">
					            <set at="opis" put="{'os-x'}" />
					        </case>
					        <else>
					            <set at="opis" put="{'inne'}" />
					        </else>
					    </match>
					</let>
				`}
				<P noindent>
					Wzorce w {tec`<case when>`}:<br />
					🔹 jedna wartość: {tec`{0}`};<br />
					🔹 kilka wartości („lub”): {tec`{2, 3, 5}`};<br />
					🔹 przedział: {tec`{10..20}`};<br />
					🔹 tablica: {tec`[1, 2, _]`};<br />
					🔹 wyliczenie: {tec`{Stan.Gotowy}`};<br />
					🔹 struktura: {tec`{x: v, y: 0}`}.<br />
					{tec`<else>`} obejmuje pozostałe przypadki i jest opcjonalny.
				</P>
			</TitleSection>

			<TitleSection prefix="K:." title="Otwarte pytania" titleLevel="h2" titleSize="1.5rem" collapsible>
				<P noindent>
					🔹 Co, jeśli rutyna się skończy, a wyjście z {tec`ret`} nie ma wartości? Błąd czy wartość pusta ({tec`None`})?<br />
					🔹 Postać {tec`formula`}: raz {tec`f(x, y) = …`}, raz {tec`w = …`}. Czy powtarza nazwy z {tec`anchor`}, {tec`set`} i {tec`ret`}?<br />
					🔹 Operatory w {tec`{…}`}: symbole, słowa czy oba (jako aliasy)?
				</P>
			</TitleSection>

			<hr />
			🫟
			<ChudaStopka />
		</main>
	);
}
