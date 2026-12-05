$pliki = @(          
    'site\client\elementy-3d\bryly-platonskie\dane.ts'
    'site\client\elementy-3d\bryly-platonskie\PodzialBryly.tsx'
    'site\client\elementy-3d\bryly-platonskie\stan.ts'
    'site\common\geom3d\piramida.ts'
)

$wyjscie = 'sklejone-piramida.txt'
$sb = [System.Text.StringBuilder]::new()
    'site\client\Kanwa3D.island.css'
    'site\client\Kanwa3D.island.tsx'
    'site\client\elementy-3d\bryly-platonskie\blokada.ts'
    'site\client\elementy-3d\bryly-platonskie\BlokadyBryly.tsx'
    'site\client\elementy-3d\bryly-platonskie\BrylyPlatonskie.tsx'
    'site\client\elementy-3d\bryly-platonskie\dane.ts'
    'site\client\elementy-3d\bryly-platonskie\obiekt.ts'
    'site\client\elementy-3d\bryly-platonskie\PodzialBryly.tsx'
    'site\client\elementy-3d\bryly-platonskie\stan.ts'
    'site\client\elementy-3d\bryly-platonskie\uklad.ts'
    'site\client\elementy-3d\bryly-platonskie\ulozenie.ts'                        
    'site\client\scena-3d\nawigacja.ts'
    'site\client\scena-3d\obiekty-dziedziny.ts'
    'site\common\geom3d\obrot-wokol-osi.ts'
    'site\common\geom3d\osie.ts'
    'site\common\geom3d\podzial-scian.ts'                     
    'site\common\geom3d\sciana.ts'
    'site\common\geom3d\wektor3.ts'
    'site\common\geom3d\wezly.ts'                                                   
)

$wyjscie = 'sklejone-zmiany.txt'
$sb = [System.Text.StringBuilder]::new()

foreach ($plik in $pliki) {
    if (-not (Test-Path -LiteralPath $plik)) {
        Write-Warning "Brak pliku: $plik"
        continue
    }

    [void]$sb.AppendLine('=' * 80)
    [void]$sb.AppendLine("PLIK: $plik")
    [void]$sb.AppendLine('=' * 80)
    [void]$sb.AppendLine((Get-Content -LiteralPath $plik -Raw -Encoding UTF8))
    [void]$sb.AppendLine()
}

$tekst = $sb.ToString()
Set-Content -LiteralPath $wyjscie -Value $tekst -Encoding UTF8
Set-Clipboard -Value $tekst

Write-Host "Sklejono pliki do: $wyjscie (i skopiowano do schowka)." -ForegroundColor Green
