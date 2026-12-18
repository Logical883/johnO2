"""Writes the pixel-art cursors to public/cursors/. X = outline, o = fill."""
from pathlib import Path

ARROW = """
X
XX
XoX
XooX
XoooX
XooooX
XoooooX
XooooooX
XoooooooX
XooooooooX
XoooooXXXXX
XooXooX
XoX.XooX
XX..XooX
X....XooX
.....XooX
......XooX
......XooX
.......XX
"""

HAND = """
.....XX
....XooX
....XooX
....XooX
....XooX
....XooXXX
....XooXooXXX
....XooXooXooXX
....XooXooXooXoX
XXX.XooXooXooXooX
XooXXooooooooXooX
XoooXoooooooooooX
.XooXoooooooooooX
..XoXoooooooooooX
..XooooooooooooX
...XoooooooooooX
...XooooooooooX
....XoooooooooX
....XooooooooX
.....XooooooX
.....XXXXXXXX
"""

CELL = 1.5  # keeps both cursors within the 32px browsers accept


def svg(art, fill):
    rows = art.strip().split('\n')
    w, h = max(map(len, rows)) * CELL, len(rows) * CELL
    cells = {'X': '', 'o': ''}
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in cells:
                cells[ch] += f'M{x * CELL:g} {y * CELL:g}h{CELL}v{CELL}h-{CELL}z'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:g}" height="{h:g}" shape-rendering="crispEdges">'
        '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="#8f8f8f"/><stop offset="0.75" stop-color="#fff"/></linearGradient></defs>'
        f'<path fill="{fill}" d="{cells["o"]}"/><path fill="#141513" d="{cells["X"]}"/></svg>'
    )


out = Path(__file__).resolve().parent.parent / 'public' / 'cursors'
(out / 'arrow.svg').write_text(svg(ARROW, 'url(#g)'))
(out / 'hand.svg').write_text(svg(HAND, '#fff'))
