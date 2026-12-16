import base64, hashlib, io, json, pathlib, re, struct, urllib.request, zipfile
from urllib.parse import urlparse
root=pathlib.Path('cinema')
dest=root/'imported-assets'
catalog=root/'imported.js'
src=catalog.read_text()
m=re.search(r'Object.freeze\((\[.*?\])\.map\(Object.freeze\)\)',src,re.S)
rows=json.loads(m[1])
seen={hashlib.sha256(base64.b64decode(p.read_text())).hexdigest() for p in dest.glob('*.glb.b64')}
packs=[
('furniture-kit','440e0608a4-1677580847/kenney_furniture-kit.zip',40,'Arredamento'),
('nature-kit','37ac38a37b-1677698939/kenney_nature-kit.zip',35,'Natura'),
('city-kit-suburban','2c871b7af2-1745479373/kenney_city-kit-suburban_20.zip',20,'Edifici')]
class Redirect(urllib.request.HTTPRedirectHandler):
 def redirect_request(self,req,fp,code,msg,headers,newurl):
  u=urlparse(newurl)
  if u.scheme!='https' or u.hostname!='kenney.nl': raise ValueError('Unexpected redirect')
  return super().redirect_request(req,fp,code,msg,headers,newurl)
opener=urllib.request.build_opener(Redirect())
pending={}
report=[]
for pack,path,count,category in packs:
 url='https://kenney.nl/media/pages/assets/'+pack+'/'+path
 archive=pathlib.Path(path.split('/')[-1])
 with archive.open('rb') as response: raw=response.read(150_000_001)
 if len(raw)>150_000_000: raise ValueError('Archive too large')
 with zipfile.ZipFile(io.BytesIO(raw)) as z:
  licenses=[i for i in z.infolist() if pathlib.PurePosixPath(i.filename).name.lower().startswith('license') and i.file_size<100000]
  license=next((z.read(i) for i in licenses if b'CC0' in z.read(i)),None)
  if not license: raise ValueError('Missing CC0 license')
  pending[dest/('license-'+pack+'.txt')]=license
  added=0
  for i in sorted(z.infolist(),key=lambda i:i.filename):
   if not i.filename.lower().endswith('.glb') or not 20<=i.file_size<=10_000_000: continue
   data=z.read(i)
   if struct.unpack_from('<4sII',data)!=(b'glTF',2,len(data)): continue
   n,kind=struct.unpack_from('<I4s',data,12)
   if kind!=b'JSON' or n>len(data)-20: continue
   doc=json.loads(data[20:20+n])
   if not doc.get('meshes') or any('uri' in v for k in ('buffers','images') for v in doc.get(k,[])): continue
   digest=hashlib.sha256(data).hexdigest()
   if digest in seen: continue
   name=pathlib.PurePosixPath(i.filename).stem
   slug=re.sub('[^a-z0-9]+','-',name.lower()).strip('-')
   id='kenney-'+pack+'-'+slug+'-v1'
   if any(r['id']==id for r in rows): continue
   seen.add(digest)
   rows.append(dict(id=id,label=name.replace('-',' ').replace('_',' ').title()+' Kenney',category=category,license='CC0',source='https://kenney.nl/assets/'+pack))
   pending[dest/(id+'.glb.b64')]=base64.b64encode(data)
   report.append(dict(id=id,sha256=digest,archive_sha256=hashlib.sha256(raw).hexdigest(),source='https://kenney.nl/assets/'+pack,member=i.filename))
   added+=1
   if added==count: break
  if added!=count: raise ValueError(f'{pack}: only {added}/{count} eligible models')
assert len(report)==95
for p,data in pending.items(): p.write_bytes(data)
catalog.write_text(src[:m.start(1)]+json.dumps(rows,ensure_ascii=False,indent=2)+src[m.end(1):])
(root/'IMPORT-95.json').write_text(json.dumps(report,indent=2))
with (root/'ASSET-INDEX.md').open('a') as f:
 f.write('\n## Kenney batch 95 (CC0)\n')
 for row in rows[-95:]: f.write('- '+row['id']+' — '+row['label']+' — '+row['source']+'\n')
print('Imported',len(report),'validated GLBs')
