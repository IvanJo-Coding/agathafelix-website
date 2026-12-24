# Memecah foto Al-Azhar jadi lapisan PNG di public/ untuk animasi Remotion.
import cv2,numpy as np
O='public/'
im=cv2.imread('../../static/raporsekolah/img/stack-alazhar.webp')
H,W=im.shape[:2]; f=im.astype(np.float32)
# background without the maps
col=np.concatenate([f[:,12:60],f[:,1035:1075]],1).mean(1); col[:12]=col[12]; col[-12:]=col[-13]
col=cv2.GaussianBlur(col[:,None,:],(1,61),0); bg=np.repeat(col,W,1)
cv2.imwrite(O+'bg.png',bg.clip(0,255).astype(np.uint8))
# silhouette
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
fg=((hsv[...,1]>75)|(hsv[...,2]<150)).astype(np.uint8)*255
fg[:110]=0; fg[985:]=0; fg[:,:180]=0; fg[:,978:]=0
fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
cs,_=cv2.findContours(fg,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
c=max(cs,key=cv2.contourArea); m=np.zeros((H,W),np.uint8); cv2.drawContours(m,[c],-1,255,-1)
m=cv2.erode(m,np.ones((3,3),np.uint8)); a=cv2.GaussianBlur(m,(3,3),0)
print('bbox',cv2.boundingRect(c))
seams=[0,262,318,374,424,W]
def save(name,rgb,al): cv2.imwrite(O+name,np.dstack([rgb.clip(0,255).astype(np.uint8),al.clip(0,255).astype(np.uint8)]))
for i,n in enumerate(['merah','kuning','ungu','biru']):
    al=np.zeros_like(a); al[:,seams[i]:seams[i+1]]=a[:,seams[i]:seams[i+1]]; save(n+'.png',f,al)
nav=np.zeros_like(a); nav[:,424:]=a[:,424:]
# foil
b,g,r=[f[...,k] for k in range(3)]
gold=((r-b)>28)&(r>75)&(hsv[...,0]<35)
box=np.zeros((H,W),bool); box[205:640,500:905]=1; box[640:760,530:668]=1; box[815:880,580:830]=1
gold=(gold&box).astype(np.uint8)*255
soft=cv2.GaussianBlur(cv2.dilate(gold,np.ones((3,3),np.uint8)),(3,3),0)
save('foil.png',f,soft)
# cover before stamping
hole=cv2.dilate(gold,np.ones((9,9),np.uint8)); hole=cv2.morphologyEx(hole,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
low=cv2.inpaint(im,hole,7,cv2.INPAINT_TELEA); low=cv2.GaussianBlur(low,(0,0),14).astype(np.float32)
_g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32); rat=np.repeat((_g/np.maximum(cv2.GaussianBlur(_g,(0,0),14),6))[...,None],3,2)
A=rat[385:655,497:627]; B=rat[385:655,783:903]
def join(p,q,n=16):
    k=np.linspace(0,1,n)[None,:,None]; return np.hstack([p[:,:-n],p[:,-n:]*(1-k)+q[:,:n]*k,q[:,n:]])
row=join(join(join(A,B),np.roll(A,90,0)),np.roll(B,150,0)); row=join(row,row); row=join(row,row)[:,:W]
tl=lambda x:x.transpose(1,0,2)
c=tl(join(tl(row),tl(np.roll(row,170,1)))); c=tl(join(tl(c),tl(c)))
c=tl(join(tl(c),tl(c)))[:H]; t=np.roll(c,40,1)
hs=cv2.GaussianBlur(hole,(9,9),0)[...,None]/255.
blank=f*(1-hs)+(low*t)*hs
save('navy.png',blank,nav)
# used foil film: a gold web fed from above, lettering punched out where it hit
x0,x1,y1,FH=474,924,912,1900
yy,xx=np.mgrid[0:FH,0:x1-x0].astype(np.float32)
s_=(xx*0.55+yy*0.35)/150; w=np.clip(0.5+0.5*np.sin(s_*2.2)+0.25*np.sin(s_*5.1+1),0,1)[...,None]
c1=np.array([38,120,176],np.float32); c2=np.array([140,214,246],np.float32)
film=c1*(1-w)+c2*w+np.random.default_rng(3).normal(0,1.2,(FH,x1-x0,1))
tight=cv2.GaussianBlur(gold,(3,3),0)
fa=np.full((FH,x1-x0),255,np.uint8); save('film.png',film,fa)
hb=np.zeros_like(fa); hb[FH-y1:]=tight[:y1,x0:x1]; save('film-bekas.png',film,fa*(1-hb/255.))
# shadow
ratio=(f/bg).min(2); sh=np.clip(1-ratio,0,.6)
out=cv2.dilate(m,np.ones((7,7),np.uint8))
sh8=(sh*255).astype(np.uint8); sh8[out>0]=0; sh8=cv2.GaussianBlur(sh8,(5,5),0)
sh8[:300]=0; sh8[:,:14]=0; sh8[:,-14:]=0; sh8[-14:]=0
L=sh8.astype(np.float32)*1.15; R=L.copy(); rmp=np.clip((np.arange(W)-330)/94.,0,1)[None,:]; L=L*(1-rmp); R=R*rmp
for n,q in (('bayang-kiri',L),('bayang-kanan',R)): save(n+'.png',np.zeros_like(f)+np.array([30,50,70],np.float32),q)
