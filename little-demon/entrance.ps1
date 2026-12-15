$ErrorActionPreference = 'SilentlyContinue'
$Host.UI.RawUI.WindowTitle = 'Little Demon'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
try { $Host.UI.RawUI.BackgroundColor = 'Black'; Clear-Host } catch {}

# One line per second, top to bottom.
$pause = 1

$summoning = @(
'   SUMMONING  [--------------------------------]   0%   the circle is drawn...'
'   SUMMONING  [######--------------------------]  20%   candles gutter...'
'   SUMMONING  [############--------------------]  40%   the air turns cold...'
'   SUMMONING  [##################--------------]  60%   something stirs below...'
'   SUMMONING  [########################--------]  80%   the gate cracks open...'
'   SUMMONING  [################################] 100%   IT  IS  HERE.'
) -replace '#', ([char]0x2588) -replace '-', ([char]0x2591)

# The ritual climbs from ash to blood to a white-hot finish.
$summonColor = @('DarkGray', 'DarkRed', 'Red', 'Magenta', 'Yellow', 'White')

$demon = @(
'                 \\             //'
'                  \\___     ___//'
'                   \   \   /   /'
'                    |   \_/   |'
'                __--=(  . Y .  )=--__'
'               /     ( \  ^  / )     \'
'              |       \  ''---''  /      |'
'              |    ___/ |     | \___   |'
'               \  /    /|     |\    \ /'
'                \/    / |     | \    \/'
'                     )  |_____|  ('
'                    (   /     \   )'
'             )      (  / |   | \  )      ('
'            ( )    ) \/  |   |  \/ (    ( )'
'             ")("   "    /_/   \_\   "   )("'
'          )  ")("  )        ^        (  ")("  ('
'         ( )  )(  ( )      /_\      ( )  )(  ( )'
)

Write-Host ''
for ($i = 0; $i -lt $summoning.Count; $i++) {
    if ($i -eq $summoning.Count - 1) {
        Write-Host $summoning[$i] -ForegroundColor White -BackgroundColor DarkRed
    } else {
        Write-Host $summoning[$i] -ForegroundColor $summonColor[$i]
    }
    Start-Sleep -Seconds $pause
}

Write-Host ''
Start-Sleep -Seconds $pause

foreach ($l in $demon) {
    # Glowing eyes line burns yellow; the horns and wings bleed red.
    if ($l -match ' Y ') {
        Write-Host $l -ForegroundColor Yellow
    } elseif ($l -match '//|\\\\') {
        Write-Host $l -ForegroundColor DarkRed
    } else {
        Write-Host $l -ForegroundColor Red
    }
    Start-Sleep -Seconds $pause
}

Write-Host ''
Write-Host '     ##########################################' -ForegroundColor DarkRed
Start-Sleep -Seconds $pause
Write-Host '     #    L  I  T  T  L  E     D  E  M  O  N    #' -ForegroundColor White -BackgroundColor DarkRed
Start-Sleep -Seconds $pause
Write-Host '     ##########################################' -ForegroundColor DarkRed
Start-Sleep -Seconds $pause
Write-Host ''
Write-Host '            *  NEVER FEAR, DEMON IS HERE  *' -ForegroundColor Yellow -BackgroundColor DarkRed
Start-Sleep -Seconds $pause

Write-Host ''
Read-Host '   ( press Enter to banish )' | Out-Null
