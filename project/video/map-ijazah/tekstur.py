# Tekstur sampul dan siku logam untuk pratinjau warna, dari lapisan yang sama.
import cv2,numpy as np
q=cv2.imread('public/navy.png',cv2.IMREAD_UNCHANGED); im=q[...,:3]
src=np.float32([[430,130],[966,141],[963,951],[430,975]]); w,h=600,888
M=cv2.getPerspectiveTransform(src,np.float32([[0,0],[w,0],[w,h],[0,h]]))
f=cv2.warpPerspective(im,M,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY).astype(np.float32)
hsv=cv2.cvtColor(f,cv2.COLOR_BGR2HSV)
mask=np.zeros((h,w),np.uint8)
mask[0:75,535:]=255; mask[810:,535:]=255
gold=((f[...,2].astype(int)-f[...,0]>12)).astype(np.uint8)*255&mask
gold=cv2.morphologyEx(gold,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
g2=cv2.inpaint(f,cv2.dilate(gold,np.ones((9,9),np.uint8)),5,cv2.INPAINT_TELEA); g=cv2.cvtColor(g2,cv2.COLOR_BGR2GRAY).astype(np.float32)
# flatten the light, keep the grain, the pressed frame and the name window
lo=np.maximum(cv2.GaussianBlur(g,(0,0),40),8); n=(g/lo); n=(n-1)*150; n=cv2.GaussianBlur(n,(0,0),.7); k=np.interp(np.arange(h),[0,430,700,h],[.62,.6,.42,.4])[:,None]; n=128+n*k; n[728:800,160:450]=128+(n[728:800,160:450]-128)*.45
n[572:690,268:482]=128+(n[572:690,268:482]-128)*.45; n=n+np.linspace(14,-14,w)[None,:]+np.linspace(10,-12,h)[:,None]; n[:,590:]=n[:,580:590].mean()
cv2.imwrite('tekstur.png',n[:,:590].clip(0,255).astype(np.uint8))
src2=np.float32([[430,126],[972,135],[968,956],[430,979]]); f2=cv2.warpPerspective(q,cv2.getPerspectiveTransform(src2,np.float32([[0,0],[590,0],[590,h],[0,h]])),(590,h),flags=cv2.INTER_CUBIC)
m2=np.zeros((h,590),np.uint8); m2[0:80,520:]=255; m2[805:,520:]=255
b2=f2.astype(int); gd=((b2[...,2]-b2[...,0]>12)&(b2[...,3]>200)).astype(np.uint8)*255&m2; gd=cv2.morphologyEx(gd,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); gd=cv2.morphologyEx(gd,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
cv2.imwrite('siku.png',np.dstack([f2[...,:3],cv2.GaussianBlur(gd,(3,3),0)]))
