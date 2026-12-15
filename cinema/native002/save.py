import os,sys,time,struct
from PIL import Image
w=int(sys.argv[1]);h=round(w*16/9);f=sys.stdin.buffer
os.makedirs(str(w),exist_ok=True)
t=time.time()
while b:=f.read(4):
 n=struct.unpack('i',b)[0]
 im=Image.frombytes('RGBA',(w,h),f.read(w*h*4),'raw','RGBA',0,-1).convert('RGB')
 im.save(f'{w}/{n:04}.jpg',quality=98,subsampling=0)
 if w==360 or n%10==0 or n==1199:print(n,round(time.time()-t,2),flush=True)
