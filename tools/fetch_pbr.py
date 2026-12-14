import pathlib, urllib.request, zipfile, io
from PIL import Image
root=pathlib.Path('assets/pbr')
ids={"wood":"Wood034","concrete":"Concrete034","brick":"Bricks037","plaster":"Concrete012","stone":"Concrete037","asphalt":"Concrete049"}
for kind,asset in ids.items():
    url='https://ambientcg.com/get?file='+asset+'_1K-JPG.zip'
    with urllib.request.urlopen(url,timeout=120) as response:
        archive=zipfile.ZipFile(io.BytesIO(response.read()))
    folder=root/kind
    folder.mkdir(parents=True,exist_ok=True)
    for key,suffix in [('color','Color'),('normal','NormalGL'),('roughness','Roughness')]:
        name=next(n for n in archive.namelist() if n.endswith('_'+suffix+'.jpg'))
        im=Image.open(io.BytesIO(archive.read(name))).convert('RGB')
        im.thumbnail((1024,1024))
        im.save(folder/(key+'.jpg'),quality=85)
