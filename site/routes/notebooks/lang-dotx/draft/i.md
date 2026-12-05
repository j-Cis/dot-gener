# PRZESTRZEŃ XYZ [i,j,k]

> standardowy układ znormalizowany: ISO 80000-2, ISO 128, ISO 5456,
> ten sam układ wykorzystywany jest też jako siatki FD / FDM / woksele:
> np w metodach numerycznych (np. metoda różnic skończonych – FDM,
> symulacje CFD, siatki wokseli w OpenVDB czy VTK) zapis [i, j, k]
> odpowiadający kolejno (x, y, z) z osią Z skierowaną
> w górę (Z-up right-handed) jest standardem.
> Norma ISO 80000-2 ustanawia wersory osi $(x, y, z)$ jako
> $(\mathbf{e}_x, \mathbf{e}_y, \mathbf{e}_z)$ lub $(\mathbf{i}, \mathbf{j}, \mathbf{k})$,
> co naturalnie pokrywa się z indeksami $[\mathbf{i}, \mathbf{j}, \mathbf{k}]$.

```Rust
#[rustfmt::skip]
const DIRECTIONS2D: [(isize, isize); 8] = [
    (-1,  1), ( 0,  1), ( 1,  1),
    (-1,  0),           ( 1,  0),
    (-1, -1), ( 0, -1), ( 1, -1),
];

#[rustfmt::skip]
const DIRECTIONS3D: [(isize, isize, isize); 26] = [
    (-1,  1,  1), ( 0,  1,  1), ( 1,  1,  1), // (F)()(B)
    (-1,  0,  1), ( 0,  0,  1), ( 1,  0,  1), // ()()()
    (-1, -1,  1), ( 0, -1,  1), ( 1, -1,  1), // (G)()(D)

    (-1,  1,  0), ( 0,  1,  0), ( 1,  1,  0),
    (-1,  0,  0),               ( 1,  0,  0),
    (-1, -1,  0), ( 0, -1,  0), ( 1, -1,  0),

    (-1,  1, -1), ( 0,  1, -1), ( 1,  1, -1), // (C)()(H)
    (-1,  0, -1), ( 0,  0, -1), ( 1,  0, -1),
    (-1, -1, -1), ( 0, -1, -1), ( 1, -1, -1), // (A)()(E)
];
```

## PŁASZCZYZNA XY [i,j]

| | | | | $\colorbox{#41855f}{\(\overset{\text{półoś}}{\boldsymbol{Y^{+}}}\)}$ | | | | |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | ➖,➕ | | | 🟰,➕ | | | ➕,➕ | |
| | | `[i-1, j+1]` | | `[i, j+1]` | | `[i+1, j+1]` | | |
| | | | ↖️ | ⬆️ | ↗️ | | | |
| $\colorbox{#854153}{półoś \(\boldsymbol{X^{-}}\)}$ | ➖,🟰 | `[i-1, j]` | ⬅️ | `[i,j]` | ➡️ | `[i+1, j]` | ➕,🟰 | $\colorbox{#854153}{półoś \(\boldsymbol{X^{+}}\)}$ |
| | | | ↙️ | ⬇️ | ↘️ | | | |
| | | `[i-1, j-1]` | | `[i, j-1]` | | `[i+1, j-1]` | | |
| | ➖,➖ | | | 🟰,➖ | | | ➕,➖ | |
| | | | | $\colorbox{#41855f}{półoś \(\boldsymbol{Y^{-}}\)}$ | | | | |

## PŁASZCZYZNA XZ [i,k]

| | | | | $\colorbox{#415485}{N: półoś \(\boldsymbol{Z^{+}}\)}$ | | | | |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | ➖,➕ | | | 🟰,➕ | | | ➕,➕ | |
| | | `[i-1, k+1]` | | `[i, k+1]` | | `[i+1, k+1]` | | |
| | | | ↖️ | ⬆️ | ↗️ | | | |
| $\colorbox{#854153}{półoś \(\boldsymbol{X^{-}}\)}$ | ➖,🟰 | `[i-1, k]` | ⬅️ | `[i,k]` | ➡️ | `[i+1, k]` | ➕,🟰 | $\colorbox{#854153}{półoś \(\boldsymbol{X^{+}}\)}$ |
| | | | ↙️ | ⬇️ | ↘️ | | | |
| | | `[i-1, k-1]` | | `[i, k-1]` | | `[i+1, k-1]` | | |
| | ➖,➖ | | | 🟰,➖ | | | ➕,➖ | |
| | | | | $\colorbox{#415485}{S: półoś \(\boldsymbol{Z^{-}}\)}$ | | | | |

## PŁASZCZYZNA YZ [j,k]

| | | | | $\colorbox{#415485}{N: półoś \(\boldsymbol{Z^{+}}\)}$ | | | | |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | ➖,➕ | | | 🟰,➕ | | | ➕,➕ | |
| | | `[j-1, k+1]` | | `[j, k+1]` | | `[j+1, k+1]` | | |
| | | | ↖️ | ⬆️ | ↗️ | | | |
| $\colorbox{#41855f}{półoś \(\boldsymbol{Y^{-}}\)}$ | ➖,🟰 | `[j-1, k]` | ⬅️ | `[j,k]` | ➡️ | `[j+1, k]` | ➕,🟰 | $\colorbox{#41855f}{półoś \(\boldsymbol{Y^{+}}\)}$ |
| | | | ↙️ | ⬇️ | ↘️ | | | |
| | | `[j-1, k-1]` | | `[j, k-1]` | | `[j+1, k-1]` | | |
| | ➖,➖ | | | 🟰,➖ | | | ➕,➖ | |
| | | | | $\colorbox{#415485}{S: półoś \(\boldsymbol{Z^{-}}\)}$ | | | | |
