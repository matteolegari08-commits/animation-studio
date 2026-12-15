from pathlib import Path
import sys
sys.path.insert(0,'..')
from master import master
from offline002 import create
out=Path('../outputs/whatiffly002')
out.mkdir(exist_ok=True,parents=True)
movie=out/'Whatiffly-002-Your-Shadow-Is-Alive.mp4'
master(Path('1080'),Path('../episodes/whatiffly002.wav'),movie,1200,1080)
create(movie,movie.with_suffix('.html'))
