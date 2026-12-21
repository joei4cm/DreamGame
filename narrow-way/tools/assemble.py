"""Run after tools/voice.py in the same offline working directory."""

from pathlib import Path
import json, sys, subprocess

out = Path(sys.argv[1])
rows = {}
lines = json.loads(subprocess.check_output(["node", str(out / "tools/lines.mjs")]))
for i, (text, name) in enumerate(lines.items()):
    num = f"{i:03}"
    row = json.loads(Path(num + ".json").read_text())[text]
    assert row[:2] == [num, name] and (out / "voices" / (num + ".mp3")).is_file()
    rows[text] = row
(out / "dialogue.json").write_text(
    json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + "\n"
)
