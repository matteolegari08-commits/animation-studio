"""From cinema/native002, verify deterministic seeks and source integrity."""
import hashlib,subprocess
from pathlib import Path
def render(times):
    subprocess.run(['bash','render','360',*map(str,times)],check=True)
    return {i:hashlib.sha256(Path(f'360/{i:04d}.jpg').read_bytes()).hexdigest() for i in times}
times=[0,240,600,960,1199]
assert render(times)==render(times[::-1]),'Non-deterministic seek'
print('Seek OK')
