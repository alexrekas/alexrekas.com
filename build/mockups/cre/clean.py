from PIL import Image, ImageFilter
import numpy as np
B=np.array([55,122,255.]); NB_LIGHT=np.array([29,88,214.]); NB_DARK=np.array([138,176,255.])
HDR=np.array([51,51,51.])
def lum(c):
  c=np.asarray(c,float)/255; c=np.where(c<=0.03928,c/12.92,((c+0.055)/1.055)**2.4); return .2126*c[...,0]+.7152*c[...,1]+.0722*c[...,2]
def process(name, out, dark_ui=False, nkf=False, header=True, h=None):
    im=Image.open('src/CRE/'+name).convert('RGB'); a=np.asarray(im).astype(float)
    if h: a=a[:h]
    H,W,_=a.shape
    protect=np.zeros((H,W),bool)
    if header: protect[0:210,4700:W]=True   # avatar photo
    r,g,b=a[...,0],a[...,1],a[...,2]
    bluish=(b-r>40)&~protect
    # blend factor relative to background
    if not dark_ui:
        t=np.clip((255-r)/(255-55),0,1); nb=np.array([255,255,255.])+t[...,None]*(NB_LIGHT-255)
        a=np.where(bluish[...,None]&(r>40)[...,None]|bluish[...,None]&(a.sum(-1)>300)[...,None], nb, a)
    else:
        # menu: blue on #333 -> light blue; blue on white (search button) -> deep blue
        onwhite=np.zeros((H,W),bool); onwhite[0:210,:]=True
        t1=np.clip((255-r)/(255-55),0,1); nb1=255+t1[...,None]*(NB_LIGHT-255)
        t2=np.clip((g-51)/(122-51),0,1); nb2=HDR+t2[...,None]*(NB_DARK-HDR)
        a=np.where((bluish&onwhite)[...,None], nb1, a); a=np.where((bluish&~onwhite)[...,None], nb2, a)
    r,g,b=a[...,0],a[...,1],a[...,2]
    neutral=(np.abs(r-g)<6)&(np.abs(g-b)<6)&~protect
    if not dark_ui:
        lg=neutral&(r>=188)&(r<=232)
        core=neutral&(r>=196)&(r<=216)
        cm=Image.fromarray((core*255).astype(np.uint8)); fill=np.asarray(cm.filter(ImageFilter.MinFilter(15)).filter(ImageFilter.MaxFilter(21)))>0
        lg=lg&~fill
        v=255-(255-r)*(255-118)/(255-204); a=np.where(lg[...,None], np.clip(v,90,255)[...,None].repeat(3,-1), a)
        mg=neutral&(r>=118)&(r<=135)&~fill
        a=np.where(mg[...,None], 100, a)
    if header:
        # find logo and username on header bar and paint them out
        hdr=a[0:210]; ink=(np.abs(hdr-HDR).sum(-1)>40)
        ink[:, :230]=False   # keep hamburger / close
        cols=np.where(ink[:, :1100].any(0))[0]
        if len(cols): a[8:200, max(230,cols.min()-6):cols.max()+8]=HDR
        a[20:190, 4440:4830]=HDR
    if nkf:
        y0,y1=2590,2675; seg=a[y0:y1,2540:2900]; ink=(seg.sum(-1)<600)
        cols=np.where(ink.any(0))[0]; runs=[];s=cols[0];p=cols[0]
        for c in cols[1:]:
            if c-p>12: runs.append((s,p)); s=c
            p=c
        runs.append((s,p)); print('nkf runs',runs)
        (n0,n1),(o0,o1)=runs[0],runs[-1]
        word=a[y0:y1,2540+o0:2540+o1+1].copy(); a[y0:y1,2540+n0-2:2540+o1+3]=255
        a[y0:y1,2540+n0:2540+n0+word.shape[1]]=word
    Image.fromarray(a.clip(0,255).astype(np.uint8)).save('out/'+out)
process('iDeal - Debt - Home Screen - v1.9.png','home.png')
process('iDeal - Debt - Deal Page - v1.9.png','deal.png',nkf=True,h=3200)
process('iDeal - Debt - Company Page - v1.9.png','company.png',h=3200)
process('iDeal - Debt - Create New Deal - v1.9.png','newdeal.png',header=False)
process('iDeal - Debt - Create New Company A - v1.9.png','newco.png',header=False)
process('iDeal - Menu - v1.9.png','menu.png',dark_ui=True)
