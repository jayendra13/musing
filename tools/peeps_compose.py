"""Build the comic characters from the Open Peeps library (CC0, Pablo Stanley).

Each character x mood is composed from the library's bust "atoms" (body, head,
face, accessories) and written to src/assets/comic/peeps/<who>-<mood>.svg.
Black and white are replaced by CSS variables (--peep-ink / --peep-paper) so
the drawings follow the site's light/dark theme. The drawing sits in a group
with id="peep", which Avatar.astro references with <use href="file.svg#peep">.

Usage (the library lives in the git-ignored design/ folder):
    python3 tools/peeps_compose.py \
        "design/open-peeps/flat-assets/Flat Assets/Separate Atoms"

Add or change characters and moods in CAST below, then re-run.
"""
import re
import sys
from pathlib import Path

# Part offsets on the library's 1136x1533 bust canvas ("a person/bust.svg").
OFFSETS = {
    "body": (147, 639),
    "head": (372, 180),
    "face": (531, 366),
    "facial-hair": (495, 518),
    "accessories": (419, 421),
}
DRAW_ORDER = ["body", "head", "face", "facial-hair", "accessories"]

# Crop around head and shoulders (x, y, width, height).
VIEWBOX = (100, 120, 1000, 1280)

CAST = {
    "alice": {
        "base": {"head": "Medium Bangs", "body": "Paper"},
        "moods": {
            "neutral": {"face": "Smile"},
            "happy": {"face": "Calm"},
            "puzzled": {"face": "Suspicious"},
            "surprised": {"face": "Awe"},
        },
    },
    "bob": {
        "base": {"head": "Short 5", "body": "Explaining", "accessories": "Glasses"},
        "moods": {
            "neutral": {"face": "Smile"},
            "happy": {"face": "Calm"},
            "puzzled": {"face": "Suspicious"},
            "surprised": {"face": "Explaining", "body": "Pointing Up"},
        },
    },
}


def inner(svg_text: str) -> str:
    body = re.search(r"<svg[^>]*>(.*)</svg>", svg_text, re.S).group(1)
    body = re.sub(r"<title>.*?</title>|<desc>.*?</desc>|<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r'\sid="[^"]*"', "", body)
    # Round long decimals to keep files small.
    body = re.sub(r"(\d+\.\d)\d+", r"\1", body)
    return body.strip()


def themed(svg: str) -> str:
    svg = svg.replace('fill="#000000"', 'style="fill:var(--peep-ink,#000)"')
    svg = svg.replace('fill="#FFFFFF"', 'style="fill:var(--peep-paper,#fff)"')
    return svg


def compose(atoms: Path, parts: dict) -> str:
    groups = []
    for kind in DRAW_ORDER:
        name = parts.get(kind)
        if not name:
            continue
        text = (atoms / kind / f"{name}.svg").read_text()
        x, y = OFFSETS[kind]
        groups.append(f'<g transform="translate({x} {y})">{inner(text)}</g>')
    vb = " ".join(map(str, VIEWBOX))
    return themed(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">'
        f'<g id="peep" fill="none" fill-rule="evenodd">{"".join(groups)}</g></svg>\n'
    )


def main() -> None:
    atoms = Path(sys.argv[1])
    out = Path(__file__).resolve().parent.parent / "src/assets/comic/peeps"
    out.mkdir(parents=True, exist_ok=True)
    for who, spec in CAST.items():
        for mood, override in spec["moods"].items():
            svg = compose(atoms, {**spec["base"], **override})
            path = out / f"{who}-{mood}.svg"
            path.write_text(svg)
            print(f"{path.relative_to(out.parent.parent.parent.parent)}  {len(svg) // 1024} KB")


if __name__ == "__main__":
    main()
