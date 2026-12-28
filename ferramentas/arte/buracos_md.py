# vãos brancos que sobraram do recorte entre galhos e cordas: viram grama (dentro do chão) ou transparência (acima dele)
import numpy as np,cv2,glob,os
from PIL import Image
A='/home/claude/idle/anim/site_cores/assets/';gr=np.asarray(Image.open(A+'planicie1.webp').convert('RGBA'));xx,yy=np.meshgrid(np.arange(342),np.arange(394));topo=yy>226-121+abs(xx-171)*.44
R=[]
for f in sorted(glob.glob(A+'md/*.webp')):
    n=os.path.basename(f)[:-5]
    im=np.asarray(Image.open(f).convert('RGBA')).copy()
    if im.shape[:2]!=(394,342):continue
    c=im[...,:3].astype(int);m=((c.min(2)>222)&(c.max(2)-c.min(2)<16)&(im[...,3]>120)&(yy<235)).astype(np.uint8);q,l,st,ce=cv2.connectedComponentsWithStats(m,connectivity=8);k=0
    for i in range(1,q):
        if st[i,4]<14:continue
        z=l==i;v=c[z].std(0).mean()
        an=(cv2.dilate(z.astype(np.uint8),np.ones((3,3)))>0)
        R.append((n,i,int(ce[i][0])-171,int(ce[i][1])-226,int(st[i,4]),round(float(v),1)))
print(len(R));print('\n'.join(map(str,R)))
for n in{r[0] for r in R}:
    f=A+f'md/{n}.webp';im=np.asarray(Image.open(f).convert('RGBA')).copy();c=im[...,:3].astype(int);claro=((c.min(2)>150)&(c.max(2)-c.min(2)<45)&(im[...,3]>60)).astype(np.uint8)
    sem=np.zeros(claro.shape,np.uint8)
    for r in R:
        if r[0]==n:sem[r[3]+226,r[2]+171]=1
    sem=cv2.dilate(sem,np.ones((5,5)))&claro
    for _ in range(14):sem=cv2.dilate(sem,np.ones((3,3)))&claro
    z=cv2.dilate(sem,np.ones((3,3)))>0;d=z&topo;e=z&~topo;im[d]=gr[d];im[e,3]=0;Image.fromarray(im).save(f,quality=90,method=6)
