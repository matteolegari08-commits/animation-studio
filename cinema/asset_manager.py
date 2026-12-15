"""Prepare licensed GLB assets for the permanent catalog; no network or paid calls."""
import argparse, hashlib, json, re, shutil, struct
from pathlib import Path
ROOT = Path(__file__).resolve().parent / "imported-assets"
MANIFEST = ROOT / "manifest.json"

def inspect(path):
    data = Path(path).read_bytes()
    if len(data) > 20*1024*1024 or len(data)<20:
        raise ValueError("GLB must be between 20 bytes and 20 MiB")
    magic, version, length = struct.unpack_from("<4sII", data)
    if magic != b"glTF" or version != 2 or length != len(data):
        raise ValueError("Invalid GLB 2.0 header")
    size, kind = struct.unpack_from("<I4s", data, 12)
    if kind != b"JSON" or 20+size>len(data):
        raise ValueError("Invalid JSON chunk")
    doc = json.loads(data[20:20+size])
    if any("uri" in item for key in ("buffers","images") for item in doc.get(key,[])):
        raise ValueError("Use embedded buffers and textures")
    return {"bytes":len(data),"sha256":hashlib.sha256(data).hexdigest(),
            "meshes":len(doc.get("meshes",[])), "materials":len(doc.get("materials",[])),
            "animations":[a.get("name",str(i)) for i,a in enumerate(doc.get("animations",[]))],
            "extensions":doc.get("extensionsRequired",[])}

def register(path, id, label, category, source, author, license):
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*-v[1-9][0-9]*",id):
        raise ValueError("Use a stable versioned ID")
    if license not in ("CC0-1.0","CC-BY-4.0"):
        raise ValueError("Only CC0 or CC BY 4.0 accepted in initial catalog")
    if not all(s.strip() for s in (label,category,source,author)):
        raise ValueError("Metadata required")
    meta=inspect(path)
    if meta["extensions"]:
        raise ValueError("Required GLTF extensions need separate compatibility testing")
    ROOT.mkdir(exist_ok=True)
    records=json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    if id in records or (ROOT/(id+".glb")).exists():
        raise ValueError("ID already exists; use a new version")
    records[id]={"label":label,"category":category,"source":source,"author":author,
                 "license":license,"file":id+".glb",**meta}
    shutil.copyfile(path,ROOT/(id+".glb"))
    tmp=MANIFEST.with_suffix(".tmp")
    tmp.write_text(json.dumps(records,indent=2,ensure_ascii=False),encoding="utf-8")
    tmp.replace(MANIFEST)
    return records[id]

if __name__=="__main__":
    p=argparse.ArgumentParser()
    sub=p.add_subparsers(dest="command",required=True)
    a=sub.add_parser("inspect"); a.add_argument("path")
    a=sub.add_parser("register"); a.add_argument("path")
    for field in ("id","label","category","source","author","license"):
        a.add_argument("--"+field,required=True)
    args=vars(p.parse_args()); command=args.pop("command")
    print(json.dumps(inspect(**args) if command=="inspect" else register(**args),indent=2))
