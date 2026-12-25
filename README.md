# Glissie

**Pedal Harp Simulator** for composers, harpists, and the simply curious. Whether you're writing for the harp without one to hand, exploring its glissandi and voicings, learning how the pedals work, or just enjoy the sound of the instrument, [Glissie](https://harpbelle.github.io/glissie/) is for you.

**A reference for which scales and chords the pedals can set up for a glissando.** The presets come from an exhaustive search of all 2,187 possible pedal settings across 27 scale and chord types. That gives 533 selectable configurations, from 360 unique pedal settings, since some share the same pedals (C major and A natural minor, for example). If a scale or chord isn't listed on a given root (under any spelling), no pedal setting can produce it in standard tuning (C major with all pedals in the middle).

Glissie can be installed as an app and works offline once loaded. Open [Glissie](https://harpbelle.github.io/glissie/), then tap **? Help** and **Install app**, or use your browser's menu:

- **Android (Chrome):** ⋮ menu → **Add to Home screen** or **Install app**
- **Computer (Chrome or Edge):** the install icon in the address bar
- **iPhone or iPad (Safari):** **Share** → **Add to Home Screen**

## What it does

- **Pedal board** D C B for the left foot, E F G A for the right, with flat (up) / natural (middle) / sharp (down) positions. Click to bounce a pedal through its positions, or drag it.
- **Scale / Arpeggio mode** plays toggleable scale degrees from any start note across a selectable number of octaves.
- **Custom order** (in Scale / Arpeggio): set the order yourself instead of playing the degrees in scale order. Tap notes to add them, repeat any note, drag to reorder or drop a note straight into the sequence, and the pattern repeats across the octaves.
- **Chord mode** plays notes selected from a 47-string grid, as a block chord or broken / arpeggiated, with an optional note limit and hand span limit.
- **Live mode** turns the string grid into a playable instrument: tap or click strings to sound them, with multi-touch.
- **Glissando mode** slides between two notes at 0.5 to 40 notes per second, ascending, descending, or both.
- **Six playing techniques**: plucked tone, harmonics, près de la table, nail, xylophonic, and étouffé, each with its own sampled sound and playable range. Glissando is only available for plucked, près de la table, and nail.
- **Notation preview** shows your current selection on a grand staff, marked with the standard sign for each technique.
- **Live pedalling**: move a pedal mid-glissando and hear the pitch change immediately, just like the real instrument.
- **Adjustable tuning**: set the reference pitch anywhere from A = 430 to 450 Hz.
- **27 preset scale & chord types** (majors, minors, hexatonics, pentatonics, the Japanese scales, the 7th chords, whole tone, and more), each computed for every root that is gliss-possible on a pedal harp.
- **Save, import, and export** your own custom pedal configurations to share with other users.
- **Real sampled harp**: all six techniques recorded on a concert harp by the author (CC0), with an adjustable sostenuto wash.
- **Light and dark themes**.

## Notes

- **Flat preference**: If a preset scale has multiple pedal configurations that result in an enharmonically equivalent pitch class, flat preference is applied i.e. the pedal configuration with the most number of flats is used in the preset for the default scale.
- **Alternate configurations**: Multiple pedal configurations that result in an enharmonically equivalent pitch class are all included as alternative configurations.
- **Out-of-order configurations**: Some pedal configurations result in notes playing out of order even if all the notes belong to that scale. Those are labelled with a warning sign.

## Credits

- **Audio**: all six techniques recorded on a concert harp by Yijun Lin (CC0 1.0).
- **Code & design**: Yijun Lin, vibe coded with [Claude.ai](https://claude.ai) (Anthropic).
- **Musical glyphs**: notation symbols extracted from [Bravura](https://github.com/steinbergmedia/bravura) (SIL OFL 1.1).
- **Display fonts**: Italianno and Ephesis, from Google Fonts (SIL OFL 1.1).

## Licence

MIT - see `LICENSE`. The bundled harp samples are CC0 (public domain); the font licences are in `OFL.txt`.
