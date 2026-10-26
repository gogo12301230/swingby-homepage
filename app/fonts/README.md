# Noto Sans KR

`NotoSansKR-Variable.woff2` is the complete Noto Sans KR variable font from
[Google Fonts](https://github.com/google/fonts/tree/e7db6ca603fd4862010383ff17ffd6cc4ffac1c0/ofl/notosanskr),
losslessly compressed to WOFF2 without subsetting or changing its outlines.
The full Korean, Latin, and other upstream character coverage is retained.

- Upstream file: `ofl/notosanskr/NotoSansKR[wght].ttf`
- Upstream commit: `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`
- Source SHA-256: `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`
- WOFF2 SHA-256: `dee7e97596528c0a14dc63d4f3cb3ab564f02d7485a9aafe92465de71b48b789`
- License: SIL Open Font License 1.1; see the unmodified `OFL.txt` alongside it.

Conversion used FontTools 4.61.1 and Brotli 1.2.1:

```python
from fontTools.ttLib import TTFont

font = TTFont("NotoSansKR[wght].ttf")
font.flavor = "woff2"
font.save("NotoSansKR-Variable.woff2")
```

The font contains the `wght` axis from 100 to 900. `app/layout.tsx` exposes
300–900, preserving the site's existing 300, 400, 500, 700, and 900 weights
and `--font-noto-sans-kr` CSS variable, with `font-display: swap`.
Keep the complete font when updating it; a Latin-only subset would lose Korean
glyphs. Its approximately 3.8 MiB size trades a larger single font download for
full language coverage without a Google Fonts build-time fetch.

Outfit remains on `next/font/google` unchanged, so builds still need Google
Fonts access for that separate display font.
