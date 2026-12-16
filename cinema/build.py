"""Pack only the modules required by the film into an offline browser preview."""

import base64, json, re
from pathlib import Path

C = Path(__file__).resolve().parent
R = C.parent


def cast_module(path):
    data = json.loads(Path(path).read_text(encoding="utf-8-sig"))
    if data.get("version") != 1 or not isinstance(data.get("characters"), list):
        raise ValueError("Expected Production 13 character-library.json v1")
    cast = data["characters"]
    if any(not isinstance(c.get("style"), dict) or not c.get("name") for c in cast):
        raise ValueError("Character missing name or style")
    source = "const roster=" + json.dumps(cast, allow_nan=False) + """;
export function character(key, overrides={}) {
  const match=roster.filter(c=>c.id===key || c.name===key);
  if(match.length!==1)throw Error('Use a unique character name or ID: '+key);
  return {...match[0].style,...overrides};
}"""
    return "data:text/javascript;base64," + base64.b64encode(source.encode()).decode()


def downtown_textures(embedded):
    """Include each shared PNG once, only for models used in this film."""
    wanted = {key for key in embedded if key.startswith("quaternius-downtown-")}
    if not wanted:
        return {}
    manifest = json.loads((C / "IMPORT-DOWNTOWN.json").read_text(encoding="utf-8"))
    models = {row["id"]: row["textures"] for row in manifest["models"]}
    images = {}
    for name in sorted({name for key in wanted for name in models[key]}):
        if not re.fullmatch(r"[a-f0-9]{20}\.png", name):
            raise ValueError("Invalid Downtown texture name")
        data = (C / "imported-assets" / "downtown" / name).read_bytes()
        images["downtown/" + name] = "data:image/png;base64," + base64.b64encode(data).decode()
    return images


def pack(audio=False, episode="ciambella", library=None):
    if not re.fullmatch("[a-zA-Z0-9_-]+", episode):
        raise ValueError("Invalid episode identifier")
    imports = {}

    def add(key, p):
        source = p.read_text(encoding="utf-8")
        if key == "actors/stickman":
            source = re.sub(r"\./face\.js(\?v=\d+)?", "actors/face", source)
        if key.startswith("sets/"):
            source = re.sub(r"\.\./core/materials\.js(\?v=\d+)?", "core/materials", source)
        if key == "core/materials":
            source = re.sub(r"export const pbrLibrary=.*?;\n", "export const pbrLibrary={};\n", source)
        imports[key] = (
            "data:text/javascript;base64," + base64.b64encode(source.encode()).decode()
        )

    for key in ["core/kit", "actors/face", "actors/stickman", "actors/animations", "core/materials", "sets/terrain", "sets/objects", "sets/architecture"]:
        add(key, R / "src" / (key + ".js"))
    add("three", R / "vendor/three.module.min.js")
    add("rounded", R / "vendor/RoundedBoxGeometry.js")
    for p in sorted(C.glob("*.js")):
        add("cinema/" + p.stem, p)
    add("episode", C / "episodes" / (episode + ".js"))
    if library:
        imports["studio/characters"] = cast_module(library)
    episode_source = (C / "episodes" / (episode + ".js")).read_text(encoding="utf-8")
    embedded = {p.name.removesuffix(".glb.b64"): p.read_text().strip() for p in (C / "imported-assets").glob("*.glb.b64") if p.name.removesuffix(".glb.b64") in episode_source}
    font = (C / "lilita.woff2.b64").read_text().strip()
    player = ""
    if audio:
        player = (
            '<audio loop src="data:audio/wav;base64,'
            + base64.b64encode(
                (C / "mix.wav" if audio is True else Path(audio)).read_bytes()
            ).decode()
            + '"></audio>'
        )
    licenses = (C / "Lilita-OFL.txt").read_text() + (R / "vendor/LICENSE").read_text()
    return f"""<!doctype html><html lang="it"><meta charset="utf-8"><title>Animation Studio • Cinema</title>
<style>@font-face{{font-family:Lilita;src:url(data:font/woff2;base64,{font})}}body{{margin:0;display:grid;place-items:center;height:100dvh;background:#160e1b}}canvas{{height:100dvh;max-width:100vw;object-fit:contain;cursor:pointer}}</style>
<body><canvas title="Play / pausa"></canvas>{player}
<script>globalThis.CAE_GLB={json.dumps(embedded)};globalThis.CAE_TEXTURES={json.dumps(downtown_textures(embedded))}</script><script type="importmap">{json.dumps({'imports':imports})}</script><script type="module">import 'cinema/main'</script>
<!--{licenses}--></body></html>"""


if __name__ == "__main__":
    (C / "preview.html").write_text(pack((C / "mix.wav").exists()), encoding="utf-8")
