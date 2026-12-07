import numpy as np
from PIL import Image, ImageFont, ImageDraw
F='../lato/package/files/lato-latin-400-normal.woff'
def fix(path, out, s, ox, oy):
    im=Image.open(path).convert('RGB'); a=np.asarray(im).astype(float)
    m=lambda x,y:(ox+x*s, oy+y*s)
    for old_box,new in [((1400,222,1560,256),'Megan Price'),((1400,503,1560,537),'Sam Walsh')]:
        x0,y0=map(int,m(old_box[0],old_box[1])); x1,y1=map(int,np.ceil(m(old_box[2],old_box[3])))
        reg=a[y0:y1,x0:x1]
        bgrow=np.median(a[y0:y1,x1+4:x1+4+int(40*s)+2],axis=1)   # per-row bg from right of name
        ink=np.abs(reg-bgrow[:,None,:]).sum(-1)>45
        ys,xs=np.where(ink); tx,ty=x0+xs.min(),y0+ys.min(); th=ys.max()-ys.min()+1
        col=reg[ink][np.argmin(reg[ink].sum(1))]
        a[y0:y1,x0:x1]=bgrow[:,None,:]
        # render: cap height of first letter should equal th (names start with capital)
        size=18.6*s
        f=ImageFont.truetype(F,size); b=f.getbbox(new)
        mask=Image.new('L',(int(b[2]+10),int(size*2)),0); ImageDraw.Draw(mask).text((-b[0]+2,-b[1]+2),new,font=f,fill=255)
        mk=np.asarray(mask).astype(float)/255; h,w=mk.shape
        tgt=a[ty-2:ty-2+h,tx-2:tx-2+w]; mk=mk[:tgt.shape[0],:tgt.shape[1]]
        a[ty-2:ty-2+h,tx-2:tx-2+w]=tgt*(1-mk[...,None])+np.array(col)*mk[...,None]
        print(out,new,'at',tx,ty,'cap',th,'col',col.astype(int))
    # red line -> grey
    X0,Y0=map(int,m(560,60)); X1,Y1=map(int,np.ceil(m(2000,105)))
    reg=a[Y0:Y1,X0:X1]; d=reg[...,0]-reg[...,1]; t=np.clip(d/80,0,1)
    grey=np.array([118,118,118.]); base=reg[...,1:2].repeat(3,-1)
    reg[:]=np.where((d>12)[...,None], base*(1-t[...,None])+grey*t[...,None], reg)
    Image.fromarray(a.clip(0,255).astype(np.uint8)).save(out)
fix('cre-wireframe-tagged.png','o-tagged.png',1,0,0)
fix('cre-hero.png','o-hero.png',0.684,277.1,74.6)
fix('cre-tile.png','o-tile.png',0.66,140.8,351.0)
for n,(s,ox,oy) in {'tagged':(1,0,0),'hero':(0.684,277.1,74.6),'tile':(0.66,140.8,351.0)}.items():
    im=Image.open('o-%s.png'%n); m=lambda x,y:(round(ox+x*s),round(oy+y*s))
    x0,y0=m(1320,60); x1,y1=m(1960,560); c=im.crop((x0,y0,x1,y1)); c=c.resize((c.width*800//c.width, c.height*800//c.width)); c.save('chk-%s.png'%n)
