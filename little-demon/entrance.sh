#!/usr/bin/env bash
# Little Demon entrance — teleprinter reveal, one line per second.
# Mirrors entrance.ps1 for macOS / Linux terminals.
pause=1
E=$'\033'
say() { printf "%s[%sm%s%s[0m\n" "$E" "$1" "$2" "$E"; }   # $1=ansi code  $2=text

printf '%s[2J%s[H%s[40m' "$E" "$E" "$E"   # clear, home, black background

summoning=(
'   SUMMONING  [--------------------------------]   0%   the circle is drawn...'
'   SUMMONING  [######--------------------------]  20%   candles gutter...'
'   SUMMONING  [############--------------------]  40%   the air turns cold...'
'   SUMMONING  [##################--------------]  60%   something stirs below...'
'   SUMMONING  [########################--------]  80%   the gate cracks open...'
'   SUMMONING  [################################] 100%   IT  IS  HERE.'
)
# The ritual climbs from ash to blood to a white-hot finish.
summon_color=( '90' '31' '91' '95' '93' '97;41' )

demon=(
'                 \\             //'
'                  \\___     ___//'
'                   \   \   /   /'
'                    |   \_/   |'
'                __--=(  . Y .  )=--__'
'               /     ( \  ^  / )     \'
"              |       \\  '---'  /      |"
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

printf '\n'
i=0
for l in "${summoning[@]}"; do
  l="${l//\#/$'\xe2\x96\x88'}"   # # -> full block
  l="${l//-/$'\xe2\x96\x91'}"    # - -> light shade
  say "${summon_color[$i]}" "$l"
  sleep "$pause"
  i=$((i+1))
done

printf '\n'; sleep "$pause"

for l in "${demon[@]}"; do
  if [[ $l == *' Y '* ]]; then
    say '93' "$l"                       # glowing eyes
  elif [[ $l == *'//'* || $l == *'\\'* ]]; then
    say '31' "$l"                       # horns and wings bleed dark red
  else
    say '91' "$l"                       # body, bright red
  fi
  sleep "$pause"
done

printf '\n'
say '31'    '     ##########################################'; sleep "$pause"
say '97;41' '     #    L  I  T  T  L  E     D  E  M  O  N    #'; sleep "$pause"
say '31'    '     ##########################################'; sleep "$pause"
printf '\n'
say '93;41' '            *  NEVER FEAR, DEMON IS HERE  *'; sleep "$pause"

printf '\n'
read -r -p '   ( press Enter to banish )' _
