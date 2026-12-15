"""Register an approved episode and its reusable factories. Run from any directory.
Usage: python cinema/register_episode.py manifest.json [--apply]
Default is dry run. Commit generated changes together after preview tests.
"""
import argparse, json, re
from pathlib import Path
C = Path(__file__).resolve().parent
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("manifest",type=Path)
    p.add_argument("--apply",action="store_true")
    a=p.parse_args()
    m=json.loads(a.manifest.read_text(encoding="utf-8"))
    if m.get("approved") is not True: raise ValueError("Explicit user approval required")
    def ident(s):
        if not isinstance(s,str) or not re.fullmatch(r"[a-z0-9-]+",s): raise ValueError("Invalid ID")
        return s
    eid=ident(m["id"])
    if not (C/"episodes"/(eid+".js")).is_file(): raise ValueError("Missing episode module")
    gallery=json.loads((C/"gallery.json").read_text(encoding="utf-8"))
    entry={k:m[k] for k in ("id","title","production","stats")}
    if not all(isinstance(v,str) for v in entry.values()): raise ValueError("Gallery fields must be strings")
    existing=[e for e in gallery if e["id"]==eid]
    if existing and existing!=[entry]: raise ValueError("Existing episode differs; review manually")
    if not existing: gallery.append(entry)
    registry=(C/"resource-extensions.js").read_text(encoding="utf-8")
    index=(C/"ASSET-INDEX.md").read_text(encoding="utf-8")
    panels={n:(C/n).read_text(encoding="utf-8") for n in ("studio.html","library.html","production.html")}
    imports={}
    for mod in m.get("modules",[]):
        mod=ident(mod)
        if not (C/(mod+".js")).is_file(): raise ValueError("Missing module "+mod)
        imports["cinema/"+mod]="./"+mod+".js"
    for asset in m.get("assets",[]):
        aid=ident(asset["id"]); mod=ident(asset["module"]); factory=asset["factory"]
        if not re.fullmatch(r"[A-Za-z_$][A-Za-z0-9_$]*",factory): raise ValueError("Invalid factory")
        if not (C/(mod+".js")).is_file(): raise ValueError("Missing factory module")
        if re.search(r"['\"]"+re.escape(aid)+r"['\"]\s*:",registry):
            raise ValueError("Asset ID already registered: "+aid+"; omit reused assets")
        imports["cinema/"+mod]="./"+mod+".js"
        alias="asset_"+aid.replace("-","_")
        registry="import {"+factory+" as "+alias+"} from "+json.dumps("cinema/"+mod)+";\n"+registry
        line=" "+json.dumps(aid)+":{label:"+json.dumps(asset["label"],ensure_ascii=False)+",category:"+json.dumps(asset["category"],ensure_ascii=False)+",create:"+alias+"},\n"
        marker="export const extensions={\n"
        if registry.count(marker)!=1: raise ValueError("Registry format changed")
        registry=registry.replace(marker,marker+line,1)
        index+="\n- "+aid+" ("+mod+".js): "+asset["label"]+". "+asset.get("notes","")+"\n"
    changes={"gallery.json":json.dumps(gallery,ensure_ascii=False,indent=2)+"\n","resource-extensions.js":registry,"ASSET-INDEX.md":index}
    for name,html in panels.items():
        match=re.search(r'(<script type="importmap">)(.*?)(</script>)',html,re.S)
        if not match: raise ValueError("Missing import map "+name)
        data=json.loads(match[2])
        for key,value in imports.items():
            old=data["imports"].get(key)
            if old and old.split("?")[0]!=value: raise ValueError("Import conflict "+key)
            if not old: data["imports"][key]=value
        if imports:
            import hashlib
            data["imports"]["cinema/resource-extensions"]="./resource-extensions.js?v="+hashlib.sha256(registry.encode()).hexdigest()[:12]
        changes[name]=html[:match.start(2)]+json.dumps(data,ensure_ascii=False,separators=(",",":"))+html[match.end(2):]
    for name,value in changes.items():
        if (C/name).read_text(encoding="utf-8")!=value:
            print(("UPDATE " if a.apply else "WOULD UPDATE ")+name)
            if a.apply: (C/name).write_text(value,encoding="utf-8")
    print("Registration complete" if a.apply else "Dry run only; use --apply after review")
if __name__=="__main__": main()
