# ⚠️

## ⚠️ 001

Poniższe zestawienie podsumowuje wszystkie zmiany wprowadzone między wersją pierwotną (`ŹRÓDŁO_NAZW.html`) a obecną (`ŹRÓDŁO_NAZW.html`) w zakresie osi **`k`**, **`l`** oraz
biegunowości **`pS⁺ / pS⁻`**.

| Element                                | Stan pierwotny (`ŹRÓDŁO_NAZW.html`) | Stan obecny (`ŹRÓDŁO_NAZW_3.html`) | Efekt w regułach systemu                                                                               |
| -------------------------------------- | ----------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **`🟢pK⁻` / `🟢k**`                    | `(+λ, 0, -λ)` (znaki mieszane)      | `(-λ, 0, -λ)` (znaki zgodne)       | Oś `k` dołączyła do `e` i `r` jako główna przekątna zgodnych znaków `(-,-)` / `(+,+)` wokół osi `🟪t`. |
| **`🟢pK⁺` / `🟢k**`                    | `(-λ, 0, +λ)` (znaki mieszane)      | `(+λ, 0, +λ)` (znaki zgodne)       | Pełna symetria trójki `(pE⁺, pK⁺, pR⁺)` w pierwszym oktancie `(+,+,+)`.                                |
| **`🟢pL⁻` / `🟢l**`                    | `(-λ, 0, -λ)` (znaki zgodne)        | `(+λ, 0, -λ)` (znaki mieszane)     | Oś `l` przejęła rolę przekątnej o przeciwnych znakach razem z `f` oraz `s`.                            |
| **`🟢pL⁺` / `🟢l**`                    | `(+λ, 0, +λ)` (znaki zgodne)        | `(-λ, 0, +λ)` (znaki mieszane)     | Para `(z, x)` ma dla `⁺` układ znaków `(+, -)`, zgodny z `pF⁺` dla `(y, z)`.                           |
| **Środki krawędzi ośmiościanu (`Y⁰`)** | `pTʸ⁰, pUʸ⁰ → 🟢l`<br>              |                                    |                                                                                                        |

<br>`pVʸ⁰, pWʸ⁰ → 🟢k` | `pTʸ⁰, pUʸ⁰ → 🟢k`<br>

<br>`pVʸ⁰, pWʸ⁰ → 🟢l` | Przypisanie środków krawędzi ośmiościanu `(±λ/2, 0, ±λ/2)` zaktualizowane do nowych osi `k` i `l`. | | **`🔵pS⁻` / `🔵s**` | `(+λ, -λ, 0)` | `(-λ, +λ, 0)`
| Odwrócenie biegunów osi `s` względem pierwotnej wersji. | | **`🔵pS⁺` / `🔵s**` | `(-λ, +λ, 0)` | `(+λ, -λ, 0)` | Domknięcie prawoskrętnego cyklu 3D $(y,z) \to (z,x) \to (x,y)$:
wszystkie trzy punkty `(pF⁺, pL⁺, pS⁺)` mają teraz układ `(+, -)`.

|

---

**Co te dwie zmiany łącznie uporządkowały w całym modelu:**

- **Czysty podział na dwie rodziny osi 2-krotnych:** Pierwsze litery par **`(e, k, r)`** opisują wyłącznie osie o zgodnych znakach niezerowych współrzędnych (`pE⁻, pK⁻, pR⁻` mają
  same minusy, `pE⁺, pK⁺, pR⁺` same plusy), natomiast drugie litery par **`(f, l, s)`** opisują wyłącznie osie o przeciwnych znakach.

- **Pełna niezmienniczość obrotowa $120^\circ$ wokół osi `🟪t`:** Obrót cykliczny osi $X \to Y \to Z \to X$ przeprowadza teraz bez żadnego wyjątku `pE⁺ → pK⁺ → pR⁺ → pE⁺`,
  `pE⁻ → pK⁻ → pR⁻ → pE⁻`, `pF⁺ → pL⁺ → pS⁺ → pF⁺` oraz `pF⁻ → pL⁻ → pS⁻ → pF⁻` (bez mieszania plusów z minusami).

- **Spójna struktura bloków w tabeli HTML:** W sekcji `ŚRODKI KRAWĘDZI i "→" ICH OSIE` Bloki 1 i 2 zawierają już wyłącznie rodzinę zgodną (`pE±, pK±, pR±`), a Bloki 3 i 4 wyłącznie
  rodzinę mieszaną (`pF±, pL±, pS±`).

- **Konfiguracja rzutów `02 HEX IZO`:** Ze względu na odwrócenie zwrotu osi `s` (`s+` ↔ `s-`), w definicji osi poziomych ekranu dla paneli `T` i `V` zmianie uległa orientacja
  wektora poziomego odpowiadająca dawnemu `(-λ, +λ, 0)` (obecnie jest to `s-` zamiast dawnego `s+`).
