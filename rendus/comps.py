# Les composants et les outils, modélisés pour Blender. Une fonction par image.
import bpy,math,random
from math import pi,cos,sin
C=bpy.context
OB=[]
M={}
def mat(c,r=.45,m=0,em=0,tr=0,sub=0):
    k=(c,r,m,em,tr,sub)
    if k in M: return M[k]
    x=bpy.data.materials.new('c'); x.use_nodes=True; b=x.node_tree.nodes['Principled BSDF']; h=c.lstrip('#'); f=[(int(h[i:i+2],16)/255)**2.2 for i in(0,2,4)]
    b.inputs['Base Color'].default_value=(*f,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    if em: b.inputs['Emission Color'].default_value=(*f,1); b.inputs['Emission Strength'].default_value=em
    if tr: b.inputs['Transmission Weight'].default_value=tr; b.inputs['IOR'].default_value=1.45
    if sub: b.inputs['Subsurface Weight'].default_value=sub
    M[k]=x; return x
NO='#17191b';GR='#4a5054';AL=('#c9cdd0',.3,1);OR=('#e0a83e',.28,1);CU=('#c8703a',.3,1);BL='#f3f1ea';RO='#c8281c';BU='#1d4fa8';VE='#0d6b3a';JA='#f0ae14'
def mm(m): return m if not isinstance(m,(str,tuple)) else mat(*(m if isinstance(m,tuple) else (m,)))
def reg(o,m): o.data.materials.clear() if o.data.materials else 0; o.data.materials.append(mm(m)); OB.append(o); return o
def bx(w,d,h,x=0,y=0,z=0,m=NO,r=.4,rz=0,rx=0,ry=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(rx,ry,rz)); o=C.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    r=min(r,w*.49,d*.49,h*.49)
    if r>0: q=o.modifiers.new('b','BEVEL'); q.width=r; q.segments=4; q.limit_method='ANGLE'; bpy.ops.object.shade_auto_smooth(angle=.6)
    return reg(o,m)
def cy(r,h,x=0,y=0,z=0,m=NO,ax='Z',b=.2,n=64,r2=None):
    rot={'Z':(0,0,0),'X':(0,pi/2,0),'Y':(pi/2,0,0)}[ax]
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=(x,y,z),rotation=rot,vertices=n)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,location=(x,y,z),rotation=rot,vertices=n)
    o=C.object; b=min(b,r*.45,h*.45)
    if b>0: q=o.modifiers.new('b','BEVEL'); q.width=b; q.segments=3; q.limit_method='ANGLE'; q.angle_limit=1
    bpy.ops.object.shade_auto_smooth(angle=.6); return reg(o,m)
def sp(r,x=0,y=0,z=0,m=NO,s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=64,ring_count=32); o=C.object; o.scale=s; bpy.ops.object.shade_smooth(); return reg(o,m)
def to(R,r,x=0,y=0,z=0,m=NO,ax='Z'):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=(x,y,z),rotation={'Z':(0,0,0),'X':(0,pi/2,0),'Y':(pi/2,0,0)}[ax],major_segments=72,minor_segments=20); bpy.ops.object.shade_smooth(); return reg(C.object,m)
def tu(P,r,m=NO,lisse=True,ferme=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.use_fill_caps=True; s=c.splines.new('NURBS' if lisse else 'POLY'); s.points.add(len(P)-1)
    for p,q in zip(s.points,P): p.co=(*q,1)
    s.use_endpoint_u=True; s.order_u=4 if len(P)>3 else 3; s.resolution_u=10; s.use_cyclic_u=ferme; o=bpy.data.objects.new('t',c); C.scene.collection.objects.link(o); return reg(o,m)
def ex(P,h,x=0,y=0,z=0,m=NO,b=.2,trous=(),rot=(0,0,0)):
    c=bpy.data.curves.new('e','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=h/2-b; c.bevel_depth=b; c.bevel_resolution=3
    for L in [P,*trous]:
        s=c.splines.new('POLY'); s.points.add(len(L)-1); s.use_cyclic_u=True
        for p,q in zip(s.points,L): p.co=(*q,0,1)
    o=bpy.data.objects.new('e',c); C.scene.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=rot; return reg(o,m)
def rond(r,x=0,y=0,n=48): return [(x+r*cos(2*pi*i/n),y+r*sin(2*pi*i/n)) for i in range(n)]
F=None
def tx(s,t,x=0,y=0,z=0,m=BL,rot=(0,0,0),al='CENTER'):
    global F
    F=F or bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf'); c=bpy.data.curves.new('x','FONT'); c.body=s; c.font=F; c.size=t; c.align_x=al; c.align_y='CENTER'; c.extrude=.03; o=bpy.data.objects.new('x',c); C.scene.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=rot; return reg(o,m)
FACE=(pi/2,0,0)
def ci(w,d,x,y,s='',m=NO,z=1.6,pattes=True,rz=0,h=1.6,t=None):
    bx(w,d,h,x,y,z+h/2+.1,m,.15)
    if pattes:
        n=max(3,int(d/1.6))
        for i in range(n):
            for k in(-1,1): bx(1.3,.5,.35,x+k*(w/2+.4),y+(i-(n-1)/2)*d/(n+.3),z+.2,AL,.05)
    if s: tx(s,t or min(w*.28,2.2),x,y,z+h+.13,'#c9cdd0')
    cy(.3,.05,x-w/2+.8,y+d/2-.8,z+h+.11,GR,b=0)
def pcb(w,d,col=BU,g=(),dr=(),h=(),seed=3,trous=True,lab=2,pin=True,grain=22):
    T=[rond(1.5,sx*(w/2-2.6),sy*(d/2-2.6)) for sx in(-1,1) for sy in(-1,1)] if trous else []
    k=1.2; P=[(-w/2+k,-d/2),(w/2-k,-d/2),(w/2,-d/2+k),(w/2,d/2-k),(w/2-k,d/2),(-w/2+k,d/2),(-w/2,d/2-k),(-w/2,-d/2+k)]
    ex(P,1.6,0,0,.8,(col,.32),.08,T)
    for t in T: x=sum(p[0] for p in t)/len(t); y=sum(p[1] for p in t)/len(t); ex(rond(2.3),.12,x,y,1.62,OR,.02,[rond(1.5)])
    def rang(L,x,cote):
        for i,s in enumerate(L):
            y=((len(L)-1)/2-i)*2.54; ex(rond(1),.1,x,y,1.63,OR,.02,[rond(.45)])
            if pin: bx(.64,.64,10,x,y,-1,OR,.1); cy(.8,.5,x,y,1.9,AL,r2=.3,b=0)
            if s: tx(s,lab*.8,x+cote*1.7,y,1.65,BL,al='LEFT' if cote>0 else 'RIGHT')
        if pin and L: bx(2.4,len(L)*2.54,2.5,x,0,-1.3,NO,.15)
    rang(g,-w/2+1.9,1); rang(dr,w/2-1.9,-1)
    R=random.Random(seed); cl=tuple(int(col[i:i+2],16) for i in(1,3,5)); cc='#%02x%02x%02x'%tuple(min(255,int(v*1.35+14)) for v in cl); xl=w/2-(9 if g else 2); xr=w/2-(9 if dr else 2)
    for i in range(grain):
        x=R.uniform(-xl,xr); y=R.uniform(-d/2+2,d/2-2); L=R.uniform(3,9)
        if R.random()<.5: bx(min(L,xr-x) if xr-x>1 else 1,.25,.05,x+min(L,max(xr-x,1))/2,y,1.62,cc,0)
        else: bx(.25,min(L,d/2-y),.05,x,y+min(L,d/2-y)/2,1.62,cc,0)
def cms(L):
    for x,y,t in L:
        z=1.6
        if t=='c': bx(1.6,.9,.8,x,y,z+.4,'#b78a55',.08); [bx(.35,.95,.84,x+k*.8,y,z+.4,AL,.05) for k in(-1,1)]
        elif t=='r': bx(1.6,.9,.5,x,y,z+.25,NO,.05); [bx(.35,.95,.54,x+k*.8,y,z+.25,AL,.05) for k in(-1,1)]
        elif t=='l': bx(1.6,.9,.6,x,y,z+.3,('#ff4a30',.3,0,2.5),.1)
def dupont(x,y,z,cols=('#5a3416',RO,'#e8860c'),dy=-1,l=30,m=NO):
    n=len(cols); bx(n*2.54,14,2.5,x,y,z,m,.3)
    for i,c in enumerate(cols): xx=x+(i-(n-1)/2)*2.54; bx(1,.3,1,xx,y+dy*7.05,z,OR,.1)
def servo(nom,col,s=1,horn=True,metal=False,x0=0,y0=0,cable=True,fiche=True):
    w,d,h=23*s,12.2*s,22.5*s; X=lambda v:x0+v*s; i0=len(OB)
    trans=col==BU; mc=(col,.3 if not trans else .22)
    bx(w,d,h*.72,X(0),y0,h*.36,mc,.7*s); bx(w,d,h*.2,X(0),y0,h*.83,mc,.6*s); bx(w+.1,d+.1,.35*s,X(0),y0,h*.72,NO,0)
    ex([(-16.3,-6),(16.3,-6),(16.3,6),(-16.3,6)] if s==1 else [(-16.3*s,-6*s),(16.3*s,-6*s),(16.3*s,6*s),(-16.3*s,6*s)],2.4*s,x0,y0,h*.69,mc,.2,[rond(1.1*s,k*14*s,0) for k in(-1,1)])
    cy(5.9*s,4*s,X(-5.6),y0,h*.93+1.9*s,mc,b=.5*s); cy(2.7*s,4*s,X(.6),y0,h*.93+1.9*s,mc,b=.5*s); cy(2.3*s,3*s,X(-5.6),y0,h*.93+4.6*s,OR if metal else BL,n=24,b=.1)
    if horn:
        hz=h*.93+6*s; hx=X(-5.6); mh=AL if metal else BL; L=16*s
        ex([(-3*s,-3.2*s),(0,-3.8*s),(L,-1.9*s),(L+1.6*s,0),(L,1.9*s),(0,3.8*s),(-3*s,3.2*s),(-4*s,0)],1.7*s,hx,y0,hz,mh,.3,[rond(.6*s,(5+i*2.8)*s,0) for i in range(4)]); cy(3.6*s,2.6*s,hx,y0,hz-.4*s,mh,b=.3); cy(1.6*s,1*s,hx,y0,hz+1.1*s,AL); bx(2.4*s,.5*s,.4*s,hx,y0,hz+1.55*s,NO,0)
    bx(w*.8,.1,h*.42,X(0),y0-d/2-.03,h*.33,(('#e9e6da' if col!=BL else NO),.35),0); tx(nom,3.6*s*min(1,6/len(nom)),X(0),y0-d/2-.12,h*.4,NO,FACE); tx('SERVO',1.7*s,X(0),y0-d/2-.12,h*.22,RO,FACE)
    for sx in(-1,1):
        for sy in(-1,1): cy(.9*s,.4*s,X(sx*10),y0+sy*4.6*s,h*.93+.1,AL,n=20)
    if cable:
        for i,c in enumerate(['#5a3416',RO,'#e8860c']): k=(i-1)*1.35*s; tu([(X(11.4),y0+k,3*s),(X(16),y0+k,2.5*s),(X(22),y0+k-2*s,1*s),(X(24),y0+k-11*s,.8*s),(X(19),y0-16*s,.8*s+i*.05),(X(12)+k*.4,y0-17*s+k,.8*s),(X(5),y0-17*s+k*.9,.9*s),(X(1),y0-17*s+k*.9,1.2*s)],.62*s,(c,.5))
        bx(13*s,4.4*s,2.6*s,X(-4),y0-17*s,1.35*s,NO,.3); [bx(1*s,.9*s,.2,X(-8),y0-17*s+k*1.35*s,2.66*s,OR,0) for k in(-1,0,1)]
def vis(x,y,L=16,r=3,tete='c',rz=0,z=None):
    zz=r*1.75 if z is None else z; c,s=cos(rz),sin(rz); g=[]
    o=cy(r*1.8,r*1.9,0,0,0,AL,'X',.3); g.append((o,0)); q=cy(r*.98,.3,0,0,0,NO,'X',0,6); g.append((q,-r*.95)); f=cy(r*.82,L,0,0,0,AL,'X',.1); g.append((f,r+L/2))
    H=[(r+.6+i*.05*2,r*.86*cos(i*.628),r*.86*sin(i*.628)) for i in range(int(L*10*.95))]; h=tu([(0+a,b,d) for a,b,d in H],r*.17,AL,False); g.append((h,0))
    for o,dx in g: o.location=(x+dx*c,y+dx*s,zz); o.rotation_euler.rotate_axis('Z',0); o.rotation_euler=((0,pi/2,rz) if o.type=='MESH' else (0,0,rz))
def ecrou(x,y,r=5.5,h=4.5): ex([(r*1.15*cos(i*pi/3),r*1.15*sin(i*pi/3)) for i in range(6)],h,x,y,h/2,AL,.35,[rond(r*.55)])
def yeux(cx,y,z,e,w=1):
    em=('#6ef0b4',.3,0,3)
    for k in(-1,1): ex([(e*.32*w*cos(a*pi/12),e*.55*sin(a*pi/12)) for a in range(24)],.1,cx+k*e,y,z+e*.35,em,.02,rot=FACE)
    tu([(cx-e*.45,y,z-e*.75),(cx-e*.2,y,z-e*1.02),(cx+e*.2,y,z-e*1.02),(cx+e*.45,y,z-e*.75)],e*.07,em)
def usbA(x,y,z,rz=0): bx(12,12,4.6,x,y,z,AL,.3,rz)
A={}
def A_(f): A[f.__name__]=f; return f
V1=(.6,-1,.62); V2=(.4,-1,1.05)
VUE={k:V2 for k in 'pca tb drv lev anneau radar dfp oled lum mpu tof hum ir5 vide gant flex ctl conv vis fils plaque res fusible sd tournevis lunettes gaine pince fer baton serre urgence codeur'.split()}
@A_
def pile9():
    bx(26,17,30,0,0,15,NO,1.6); bx(26.3,17.3,13,0,0,37,(CU[0],.32,.8),1.6); cy(3.6,3,-6.5,0,44.6,AL); cy(2.2,3.6,-6.5,0,45,NO); cy(4.4,3,6.5,0,44.6,AL,n=6); cy(3.1,3.3,6.5,0,45,NO,n=6); tx('9V',13,0,-8.62,15,BL,FACE); tx('+',6,-7,-8.8,37,NO,FACE); tx('–',6,7,-8.8,37,NO,FACE)
@A_
def alim():
    bx(78,56,46,0,0,25,'#d5d9d6',3); bx(74,1.6,42,0,-28,25,'#30363a',1); bx(40,1,14,-13,-29,36,('#081210',.15),.4); tx('5.00',10,-15,-29.6,36,('#ff3b22',.3,0,5),FACE); tx('V',5,2,-29.6,34,('#ff3b22',.3,0,5),FACE); cy(6.5,7,24,-31,36,NO,'Y',.8,24); bx(1,1,5,24,-34.6,39,BL,0)
    for x,c in((-22,NO),(-2,RO)): cy(4.2,9,x,-32,14,c,'Y',.6,12); cy(2,11,x,-33,14,AL,'Y'); 
    tx('–',7,-22,-29,23,BL,FACE); tx('+',7,-2,-29,23,BL,FACE); bx(10,3,8,24,-29.4,14,('#1fae63',.3,0,.6),.8)
    [bx(5,5,3,x,y,1,NO,1) for x in(-32,32) for y in(-20,20)]
@A_
def batterie():
    bx(68,34,24,0,0,12,(BU,.28),3); bx(50,.2,17,2,-17.05,12,'#f2f0e8',0); tx('7,4 V',9,2,-17.3,14,NO,FACE); tx('Li-ion  2200 mAh',3.6,2,-17.3,6.6,RO,FACE); tx('2S',10,-6,0,24.05,BL)
    for i,(c,k) in enumerate(((RO,1),(NO,-1))): tu([(33,k*4,16),(44,k*4,17),(52,k*4-6,9),(50,k*2-18,4),(40,k*2.5-24,3.4),(30,k*2.5-26,3.4)],1.9,(c,.4))
    bx(15,15,8,22,-26,4.2,(JA,.4),1); [cy(1.8,8,12.5,-26+k*3.3,4.2,OR,'X') for k in(-1,1)]
@A_
def accus():
    bx(66,62,4,0,0,2,NO,1); [bx(3,62,14,k*32,0,7,NO,.6) for k in(-1,1)]; [bx(66,2.4,12,0,k*30,6,NO,.6) for k in(-1,1)]
    for i in range(4):
        y=(i-1.5)*14.6; s=1 if i%2 else -1; cy(6.9,42,-s*3,y,10.5,('#157a45',.25),'X',.8); cy(6.95,9,s*20,y,10.5,('#d8dcd9',.25,.7),'X',.8); cy(2.4,3,s*26,y,10.5,AL,'X',.4); tu([(-s*(24.6+t*.055),y+4*cos(t*.55)*(1-t/170),10.5+4*sin(t*.55)*(1-t/170)) for t in range(100)],.35,AL); tx('1,2 V  AA',4.4,-s*3,y,17.42,BL)
    [tu([(33,k*3+20,6),(42,k*3+20,6),(50,k*3+12,2),(48,k*3-6,1.3),(52,k*3-20,1.3)],1.1,(c,.4)) for c,k in((RO,1),(NO,-1))]
@A_
def alimpi():
    bx(46,32,60,0,0,32,('#f1efe8',.38),6); tx('5,1 V   5 A',4.6,0,-16.15,24,GR,FACE); tx('27 W',9,0,-16.15,38,RO,FACE); [cy(2,18,k*9.5,8,70,AL,b=1) for k in(-1,1)]
    tu([(0,0,2),(8,-22,2),(34,-34,2),(58,-24,2),(60,-2,2),(48,12,2)],2,('#f1efe8',.4)); bx(9,16,6,45,18,3.4,('#f1efe8',.4),2); bx(8.4,7,2.6,43,28,3.4,AL,1.2)
@A_
def chargeur():
    bx(38,28,44,0,0,24,('#f1efe8',.35),6); bx(15,1,7,0,-14,30,NO,.4); bx(12.6,1.4,2.4,0,-14.2,31,BL,.2); tx('5 V',7,0,-14.15,16,GR,FACE); [cy(2,16,k*9,4,52,AL,b=1) for k in(-1,1)]
    tu([(44,-18,3),(60,-22,2),(64,2,2),(44,18,2),(30,24,2)],1.7,NO); bx(17,14,7,36,-18,3.6,NO,1.4); bx(13,11.5,4.6,23,-18,3.6,AL,.4)
@A_
def pc():
    bx(120,80,5,0,0,3,('#8c9397',.35,.8),2.2); bx(108,40,.4,0,12,5.6,NO,.1); bx(36,22,.3,0,-25,5.6,('#7b8286',.4,.7),.1)
    for j in range(5):
        for i in range(13): bx(6.9,6.4,1,(i-6)*8,27-j*7.6,6,('#23282b',.5),.5)
    a=-.28; bx(120,3.4,78,0,51,43,('#8c9397',.35,.8),1.6,rx=a); bx(112,.6,70,0,49.1,43.4,('#0d1a15',.12),.3,rx=a)
    import mathutils
    L=[('void loop() {','#7ee2b0'),('  digitalWrite(LED, HIGH);','#f3f1ea'),('  delay(500);','#f0c040'),('  digitalWrite(LED, LOW);','#f3f1ea'),('  delay(500);','#f0c040'),('}','#7ee2b0')]
    for i,(s,c) in enumerate(L): z=28-i*10; tx(s,6.4,-50,49.1-.6-z*sin(-a)*-1,43.4+z*cos(a),(c,.4,0,1.6),(pi/2+a,0,0),'LEFT')
@A_
def fusible():
    cy(5,34,0,0,6,('#e8f4f6',.03,0,0,.95),'X',.2); [cy(5.6,11,k*15,0,6,AL,'X',.6) for k in(-1,1)]; tu([(-12,0,6),(-6,0,7),(0,0,5.6),(6,0,6.8),(12,0,6)],.42,CU); tx('5 A',4.6,15,0,11.65,NO)
    [tu([(k*20,0,6),(k*30,0,6),(k*34,-2*k,2),(k*46,-6*k,1)],.8,AL) for k in(-1,1)]
@A_
def inter():
    bx(30,22,14,0,0,14,NO,.8); bx(34,26,2.6,0,0,22,NO,1); bx(12,17,6,-6,0,24.4,(RO,.3),1,ry=-.18); bx(12,17,6,5.6,0,23,(RO,.3),1,ry=-.26); tx('I',7,-6.6,0,27.65,BL,(0,-.18,0)); tx('O',7,6.4,0,25.95,BL,(0,-.26,0)); [bx(1,6.3,10,x,0,3.6,OR,.2) for x in(-9,0,9)]
@A_
def urgence():
    bx(66,66,34,0,0,17,(JA,.4),4); cy(17,3,0,0,35,NO); cy(9,8,0,0,39,(RO,.35)); cy(20,7,0,0,45,(RO,.28),b=2.5); cy(12,1,0,0,49,(RO,.28)); tx('STOP',10,0,-33.1,17,NO,FACE)
    [cy(2.4,1.4,x,y,34.2,AL) for x in(-26,26) for y in(-26,26)]
@A_
def conv():
    pcb(44,23,BU,lab=2,pin=False,trous=True,grain=16)
    cy(6.5,7,6,-1,5.1,NO,b=1.2); to(5,2.6,6,-1,5,('#d9b45a',.6)); [tu([(6+2.3*cos(a),-1+2.3*sin(a),5),(6+5*cos(a),-1+5*sin(a),8.1),(6+7.8*cos(a),-1+7.8*sin(a),5)],.55,CU) for a in [i*2*pi/20 for i in range(20)]]
    bx(10,9,4.4,-7,3,4,NO,.3); bx(10,2,1,-7,8.5,2.4,AL,.1); [bx(.9,4,.4,-7+(i-2)*1.7,-2.8,2,AL,.05) for i in range(5)]
    for x in(-16.5,17): cy(4,8.5,x,2,6,AL,b=.6); ex([(4.02*cos(a*pi/10),4.02*sin(a*pi/10)) for a in range(-4,5)],.2,x,2,10.3,NO,.02); bx(9,9,.8,x,2,2,NO,.2)
    bx(9.6,4.8,9.5,0,-8.4,6.4,(BU,.35),.4); cy(1.3,1.4,3.4,-8.4,11.6,OR); bx(2.4,.4,.4,3.4,-8.4,12.2,NO,0)
    for x,y,s in((-19,-8,'IN+'),(-19,9.3,'IN-'),(19,-8,'OUT+'),(19,9.3,'OUT-')): tx(s,1.9,x*.62,y*1.03,1.66,BL)
@A_
def res():
    cor=('#d9b98a',.45); cy(4.6,18,0,0,7,cor,'X',1.6); [cy(5.5,6,k*9,0,7,cor,'X',2) for k in(-1,1)]
    for x,c,r in((-9,'#e8720c',5.58),(-4,'#e8720c',4.68),(0,'#5a3416',4.68),(9,'#d9a441',5.58)): cy(r,2.2,x,0,7,(c,.4),'X',.05)
    [tu([(k*11,0,7),(k*24,0,7),(k*28,0,3),(k*40,-3*k,.9)],.75,AL) for k in(-1,1)]
@A_
def led():
    g=('#f01408',.08,0,.25,.35); cy(8,13,0,0,28,g,b=.4); sp(8,0,0,34.4,g); cy(9.4,3,0,0,21.4,g,b=.5); bx(.9,3.6,10,-2.4,0,24,AL,.1); bx(4.6,3,3.4,1.8,0,29.4,AL,.4); bx(.9,1.6,8,2.4,0,24,AL,.1); sp(1.5,0,0,30.8,('#fff0b0',.3,0,14)); bx(1.3,1.3,20,-2.6,0,10,AL,.15); bx(1.3,1.3,20,2.6,0,10,AL,.15)
    tx('+',7,9,0,8,RO,FACE); tx('–',7,-9,0,8,NO,FACE)
@A_
def bouton():
    bx(24,24,9,0,0,6,NO,.8); bx(24,24,1,0,0,10.8,AL,.3); cy(8,8,0,0,14,(RO,.35),b=1.4); [cy(1.3,.8,x,y,11.5,NO) for x in(-9,9) for y in(-9,9)]; [tu([(x,k*12,5),(x,k*16,5),(x,k*17,-1),(x,k*16,-5)],.9,AL,False) for x in(-8,8) for k in(-1,1)]
@A_
def condo():
    cy(10,26,0,0,24,('#1c2f66',.25),b=1.4); cy(8.4,.6,0,0,37,AL); [bx(12,.3,.2,0,0,37.35,GR,0,rz=a) for a in(0,pi/2)]
    ex([(10.1*cos(a),10.1*sin(a)) for a in [(-1.35+i*.08) for i in range(11)]]+[(9.4*cos(a),9.4*sin(a)) for a in [(-.55-i*.08) for i in range(11)]],24,0,0,24,('#cfd6e4',.35),.02)
    tx('1000µF',4.4,-3.4,-10.2,28,BL,FACE); tx('16V',4.4,-3.4,-10.2,21,BL,FACE); [tx('–',5,6.5,-8.5,z,NO,(pi/2,0,.65)) for z in(16,24,32)]; cy(.7,14,4,0,5,AL); cy(.7,18,-4,0,3,AL)
@A_
def pca():
    pcb(62,26,BU,('GND','OE','SCL','SDA','VCC','V+'),seed=5); ci(7,9.5,-9,4,'9685')
    for j in range(16):
        x=-20+j*2.54+ (j//4)*1.2; [bx(2.3,2.3,2.6,x,-10.6+i*2.54,3,c,.1) for i,c in enumerate((NO,NO,NO))]; [bx(.64,.64,8,x,-10.6+i*2.54,7,OR,.08) for i in range(3)]
        if j%4==1: tx(str(j//4*4)+'-'+str(j//4*4+3),1.9,x+1.2,-3.1,1.66)
    bx(11,8,8.5,8,9,5.8,('#16934c',.4),.5); [cy(1.9,.4,8+k*2.6,9,10.1,AL) or bx(3,.5,.3,8+k*2.6,9,10.35,NO,0) for k in(-1,1)]; cms([(0,3,'c'),(0,6,'r'),(18,3,'r'),(18,6,'r'),(22,3,'c'),(-2,9,'l')])
@A_
def tb(): pcb(20.5,21.5,RO,('PWM','IN2','IN1','STB','IN1','IN2','PWM','GND'),('VM','VCC','GND','A1','A2','B2','B1','GND'),trous=False,lab=1.5,grain=8); ci(5.4,7.6,0,0,'6612'); cms([(0,7,'c'),(0,-7,'c')])
@A_
def drv():
    pcb(15.5,21.5,'#6a2a8c',('EN','M0','M1','M2','RST','SLP','STP','DIR'),('VM','GND','B2','B1','A1','A2','FLT','GND'),trous=False,lab=1.1,grain=6); ci(5,6,0,1,'8825',h=1); [bx(8.6,.9,5,0,y,5.4,('#2a5fd0',.35,.6),.1) for y in(-2.4,-.8,.8,2.4,4)]; bx(8.8,8.6,1.4,0,.8,3.4,('#2a5fd0',.35,.6),.1); cy(1.5,1.2,0,-7.4,2.4,AL); bx(2,.4,.3,0,-7.4,3.1,NO,0)
@A_
def lev():
    bx(19.5,6.4,3.6,0,0,5.6,NO,.35); cy(1.1,.2,-9.2,0,7.4,GR); tx('74AHCT125',2.4,.6,.6,7.45,'#c9cdd0'); tx('N  5V',1.5,.6,-1.6,7.45,'#c9cdd0')
    for i in range(7):
        for k in(-1,1): x=(i-3)*2.54; bx(1.4,1.2,.3,x,k*3.6,5.3,AL,.05); bx(1.4,.3,3.4,x,k*4.1,3.7,AL,.05); bx(.6,.3,3.2,x,k*4.1,.9,AL,.05)
@A_
def anneau():
    ex(rond(34,n=96),1.6,0,0,.8,(NO,.35),.1,[rond(24,n=96)]); L=['#ff4030','#ff9020','#ffe040','#60e050','#30d0c0','#3080ff','#8050ff','#ff50b0']
    for i in range(16): a=i*pi/8; x,y=29*cos(a),29*sin(a); bx(5,5,1.6,x,y,2.4,BL,.2,a); cy(1.9,.3,x,y,3.2,(L[i//2],.2,0,7),b=0); b=a+pi/16; bx(1.7,.9,.7,29*cos(b),29*sin(b),1.9,'#b78a55',.1,b)
    for i,(c,s) in enumerate(((RO,'5V'),(NO,'GND'),('#1f9d55','DIN'))): x=(i-1)*4; tu([(x,-32,1.8),(x,-38,2),(x*1.3,-48,1.4),(x*2,-60,1.2)],1,(c,.4))
def _s(n,c,s=1,m=False): return lambda: servo(n,c,s,True,m)
A['servo3']=_s('SG90',BU); A['servo']=_s('MG90S',BU,1,True); A['gros']=_s('MG996R','#1c1f21',1.7,True); A['ds']=_s('DS3225','#8e2216',1.75,True)
@A_
def patte3(): [servo('MG90S',BU,1,True,True,0,(i-1)*-22,cable=False) for i in range(3)]
@A_
def patte2(): [servo('MG90S',BU,1,True,True,0,(i-.5)*-24,cable=False) for i in range(2)]
@A_
def sts():
    bx(45,25,31,0,0,15.5,('#24292c',.35),1.2); [bx(45.2,25.2,.3,0,0,z,NO,0) for z in(8,24)]; cy(10,3,-10,0,32,AL,n=48); cy(3,1,-10,0,34,NO); [cy(1.3,.6,-10+7*cos(a),7*sin(a),33.7,NO) for a in [i*pi/2+.78 for i in range(4)]]
    bx(30,.1,13,2,-12.6,16,'#e9e6da',0); tx('STS3215',5,2,-12.8,18,NO,FACE); tx('BUS  ID 1',2.6,2,-12.8,12.6,RO,FACE); [bx(3,9,6,22.8,k*6,6,BL,.3) for k in(-1,1)]; [cy(1.4,.6,x,y,31.1,AL) for x in(-20,20) for y in(-10,10)]
    [tu([(24,-6+k*2,6),(34,-6+k*2,6),(42,-14+k*2,2),(36,-28+k*2,1.4),(10,-30+k*2,1.4)],.8,(c,.4)) for k,c in((-1,NO),(0,RO),(1,BL))]
@A_
def ctl():
    pcb(42,30,'#1a1d20',lab=2,pin=False,seed=8); ci(6,6,-2,2,'USB'); bx(9,7.4,3.4,17.5,0,3.4,AL,1.2); cy(5,10,-15,6,7,NO,'X'); bx(9,14,10,-14,6,7,NO,.6); cy(3.4,.5,-18.6,6,8,AL,'X'); [bx(9,5,6,x,-11,4.6,BL,.4) for x in(-6,6)]; tx('SERVO',2.4,0,-6.8,1.66); tx('6-12V',2.2,-13,-3.4,1.66); cms([(5,8,'c'),(8,8,'r'),(11,8,'l'),(5,-3,'r')])
@A_
def moteur():
    cy(6,15,8,0,6,AL,'X',.8); bx(15,10,.2,8,0,1.1,AL,0); bx(9,12,10,-4.6,0,6,(OR[0],.35,.9),.3); [cy(2+i*.6,1.2,-2-i*1.6,-2+i,7,OR,'X',.1,20) for i in range(4)]; [bx(.8,12.2,10.2,x,0,6,OR,.1) for x in(-.2,-9)]; cy(1.5,11,-14.5,0,6,AL,'X',.2); cy(3,1.2,16,0,6,NO,'X'); [bx(2.4,.5,2,16.6,k*3.6,6,OR,.1) for k in(-1,1)]
    [tu([(17,k*3.6,6),(23,k*4,6),(28,k*4-4,1),(20,k*3-14,.8),(6,k*3-17,.8)],.7,(c,.4)) for k,c in((1,RO),(-1,NO))]
@A_
def codeur():
    cy(12.5,30,8,0,12.5,AL,'X',1); cy(12.6,20,-17,0,12.5,('#aeb4b8',.3,1),'X',.6); cy(6,2,-28,3,12.5,AL,'X'); cy(2,14,-33,3,12.5,AL,'X'); cy(13,1.4,24,0,12.5,(VE,.35),'X',.1); cy(5,4,27,0,12.5,NO,'X'); bx(5,14,5,26,0,2.8,BL,.4)
    [tu([(29,(k-2.5)*2,3),(38,(k-2.5)*2,3),(46,(k-2.5)*2-10,1),(34,(k-2.5)*2-26,.9),(6,(k-2.5)*2-28,.9)],.75,(c,.4)) for k,c in enumerate((RO,NO,BU,'#1f9d55',JA,BL))]
@A_
def nema():
    ch=5; q=21; P=[(-q+ch,-q),(q-ch,-q),(q,-q+ch),(q,q-ch),(q-ch,q),(-q+ch,q),(-q,q-ch),(-q,-q+ch)]; ex(P,9,0,0,4.5,AL,.4); ex(P,20,0,0,19,('#1c1f21',.45,.3),.2); ex(P,9,0,0,33.5,AL,.4,[rond(1.6,a*15.5,b*15.5) for a in(-1,1) for b in(-1,1)]); cy(11,2.2,0,0,39,AL); cy(2.5,22,0,0,48,AL,b=.3); bx(1.2,5,14,2.4,0,52,NO,0) if 0 else 0; tx('NEMA 17',5,0,-21.2,19,BL,FACE); bx(10,16,6,21,0,5,BL,.5,rz=pi/2) if 0 else bx(5,16,6,22,0,5,BL,.5)
    [tu([(24,(k-1.5)*2.6,5),(34,(k-1.5)*2.6,5),(42,(k-1.5)*2.6-8,1.4),(38,(k-1.5)*2.6-28,1.2)],1,(c,.4)) for k,c in enumerate((RO,BU,'#1f9d55',NO))]
@A_
def radar(): pcb(16,30,VE,trous=False,grain=5); ci(5,5,0,-7,'24G',h=1); [bx(3,3.4,.12,x,y,1.65,OR,.02) for x in(-4,0,4) for y in(4,9)]; [bx(.4,3,.1,x,6.6,1.65,OR,0) for x in(-4,0,4)]; cms([(-5,-2,'c'),(5,-2,'r'),(5,-11,'l')]); [bx(.64,9,.64,(i-2)*2.54,-17,2.4,OR,.08) for i in range(5)]; bx(13,2.5,2.5,0,-14,2.8,NO,.2)
@A_
def dfp(): pcb(21,21,BU,('VCC','RX','TX','DAC','DAC','SPK','GND','SPK'),('BSY','USB','USB','AK2','AK1','IO2','GND','IO1'),trous=False,lab=1.2,grain=6); bx(12,14,1.6,0,-3,2.5,AL,.3); bx(10.6,5,.8,0,-11,2.4,NO,.2); tx('micro SD',1.7,0,-2,3.35,GR); ci(4,4,0,7,'')
@A_
def hp():
    ex(rond(31,n=96),3,0,0,16,NO,.5,[rond(26,n=96)]); to(26.6,2.2,0,0,17.6,('#2a2d2f',.7)); cy(25,8,0,0,13.4,('#33383b',.75),r2=9,n=96,b=0).rotation_euler=(pi,0,0); sp(8,0,0,11,('#22272a',.4),(1,1,.55)); cy(24,10,0,0,8,GR,r2=26,b=0) if 0 else 0; cy(18,8,0,0,6,AL,b=1); [cy(2,3.4,28.4*cos(a),28.4*sin(a),16.1,AL) for a in [pi/4+i*pi/2 for i in range(4)]]; tu([(20,-20,14),(34,-30,8),(50,-26,2),(58,-34,2)],1.1,(RO,.4)); tu([(16,-23,14),(30,-36,8),(46,-32,2),(54,-40,2)],1.1,(NO,.4))
@A_
def pile1():
    cy(7,34,-2,0,8,NO,'X',.8); cy(7.05,13,12,0,8,(CU[0],.32,.8),'X',.8); cy(2.6,3,20,0,8,AL,'X',.4); cy(6,1,-19.4,0,8,AL,'X',.2); tx('1,5 V',6,-6,-7.05,8.6,BL,FACE); tx('+',7,12,-7.15,8.6,NO,FACE)
@A_
def pile4():
    bx(62,21,58,0,0,29,(BU,.35),2); bx(62.4,21.4,12,0,0,52,(CU[0],.32,.8),2); bx(9,.7,12,-16,0,63,AL,.2); bx(9,.7,22,14,0,67,AL,.2,rx=.25); tx('4,5 V',17,0,-10.6,26,BL,FACE); tx('+',9,-16,-10.8,52,NO,FACE); tx('–',9,14,-10.8,52,NO,FACE)
@A_
def ampoule():
    sp(13,0,0,38,('#ffffff',.02,0,0,1)); cy(5.4,12,0,0,22,AL,b=.6); [to(5.5,.55,0,0,z,AL) for z in(18.5,21,23.5,26)]; cy(3,3,0,0,15,NO,r2=5); bx(30,16,7,0,0,3.5,NO,1); cy(7.4,8,0,0,10,('#d9d6c8',.4),b=.6); [cy(2.6,2,k*11,0,8,OR) for k in(-1,1)]
    f=('#ffb84a',.3,0,40); tu([(-4,0,37),(-2.4,0,40),(-.8,0,37.6),(.8,0,40),(2.4,0,37.6),(4,0,40)],.5,f); [tu([(k*1.6,0,27),(k*3,0,33),(k*4,0,37 if k<0 else 40)],.35,AL) for k in(-1,1)]
@A_
def pot():
    cy(12,9,0,0,14,AL,'Y',.8); cy(4,10,0,-9,14,OR,'Y',.3); cy(9,12,0,-17,14,(NO,.4),'Y',1.2,24); bx(1.2,.6,7,0,-23.2,18,BL,.1); bx(20,1.6,14,0,3,7,('#8a5a30',.6),.4); [bx(1.6,.6,12,k*6,3,-1,AL,.1) for k in(-1,0,1)]
@A_
def ldr():
    c=('#d9882e',.3); cy(11,4,0,0,26,('#e9dfc4',.4),'Y',.8); P=[]
    for i in range(7):
        x=-6+i*2; h=(81-x*x)**.5*.8; P+=[(x,-2.3,26+(h if i%2 else -h)),(x,-2.3,26-(h if i%2 else -h))]
    tu(P,.45,c,False); [cy(1.1,.6,k*8.6,-2.1,26,AL,'Y') for k in(-1,1)]; [cy(.7,17,k*4,0,8,AL) for k in(-1,1)]
@A_
def trans():
    ex([(9*cos(a),9*sin(a)) for a in [-.75+i*.155 for i in range(31)]],17,0,0,26,(NO,.35),.4,rot=(0,0,0)); tx('NPN',4.6,0,-6.7,28,BL,FACE); [bx(1.4,1.4,18,k*5,0,9,AL,.15) for k in(-1,0,1)]; [tx(q,5,(i-1)*5,-3,2,NO,FACE) for i,q in ()]
@A_
def buzzer(): cy(12,18,0,0,15,NO,b=1); cy(2.4,.6,0,0,24,('#050606',.9)); cy(8,.3,0,0,24.1,('#24282a',.6)); cy(2.4,.7,0,0,24.2,('#020303',.9)); tx('+',7,-7,-5,24.4,BL); cy(.7,16,-5,0,0,AL); cy(.7,12,5,0,2,AL)
@A_
def oled():
    pcb(54,54,BU,(),lab=2,grain=5); bx(52,34,2.4,0,-2,2.9,('#07090a',.06),.3); bx(46,24,.1,0,0,4.15,('#030405',.04),0); w=('#bfeaff',.3,0,4); [bx(7,9,.12,k*9,2,4.22,w,1.5) for k in(-1,1)]; tu([(-5,-6,4.2),(-2,-8.4,4.2),(2,-8.4,4.2),(5,-6,4.2)],.55,w)
    for i,s in enumerate(('GND','VCC','SCL','SDA')): x=(i-1.5)*5; ex(rond(1.4),.1,x,23,1.63,OR,.02,[rond(.6)]); bx(.9,.9,12,x,23,-2,OR,.1); cy(1.1,.8,x,23,2,AL,r2=.4,b=0); tx(s,1.9,x,19.3,1.66)
@A_
def lum(): pcb(19,14,BU,('VCC','GND','SCL','SDA','ADR'),trous=False,lab=1.6,grain=6); bx(4,5,1,2.4,0,2.2,BL,.2); bx(2,2,.3,2.4,0,2.8,('#d8a020',.2),.05); cms([(6.6,3.4,'c'),(6.6,0,'r'),(6.6,-3.4,'c')])
@A_
def mpu(): pcb(16,21.5,BU,('VCC','GND','SCL','SDA','ADO','INT'),trous=False,lab=1.5,grain=8); ci(4,4,2.4,1,'6050',h=.9,t=1.2); tu([(5,-8,1.7),(5,-3,1.7)],.15,BL,False) if 0 else 0; tx('Y',2,2.4,6.4,1.66); tx('X',2,6,1,1.66); cms([(3,-4,'c'),(3,-6.4,'r'),(6,-4,'r'),(-1,8.4,'l')])
@A_
def tof(): pcb(25,12.5,'#5c2a86',lab=1.5,grain=5,seed=6); bx(4.6,2.5,1.1,0,2,2.2,NO,.1); cy(.7,.1,-1.3,2,2.78,('#3a1840',.1)); cy(.5,.1,1.2,2,2.78,('#9a2030',.1)); [ex(rond(1),.1,(i-2)*2.54,-4.4,1.63,OR,.02,[rond(.45)]) or bx(.64,.64,10,(i-2)*2.54,-4.4,-1,OR,.08) for i in range(5)]; cms([(5,2,'c'),(-5,2,'r')])
@A_
def hum():
    P=[(-49,-11),(33,-11),(49,-2),(49,2),(33,11),(-49,11)]; ex(P,1.6,0,0,.8,(NO,.4),.1); [bx(66,2.2,.1,8,y,1.62,('#2f3437',.4),0) for y in(-7,-3.4,0,3.4,7)]; ci(4,5,-32,3,''); bx(7,9,6,-46,0,4.4,BL,.5); tx('v2.0',2.6,-32,-5,1.66); cms([(-38,-5,'c'),(-26,5,'r'),(-26,-6,'r')]); [tu([(-49,k*2.4,4.4),(-60,k*2.4,4.4),(-68,k*2.4-6,1.4),(-62,k*2.4-24,1.2)],1,(c,.4)) for k,c in((-1,NO),(0,RO),(1,JA))]
@A_
def ir5():
    pcb(72,14,NO,lab=1.5,grain=8); 
    for i in range(5): x=(i-2)*12.5; bx(7,5,4,x,-2.6,3.6,NO,.3); cy(1.7,.6,x-1.7,-2.6,5.8,('#5a86c8',.1)); cy(1.7,.6,x+1.7,-2.6,5.8,('#101214',.1)); tx('S%d'%(i+1),1.9,x,2.4,1.66); cms([(x+4,4.6,'l')])
@A_
def vide(): pcb(32,14,BU,lab=1.5,grain=8,seed=4); [cy(2.5,8,19,k*3.2,5,c,'X',.3) or sp(2.5,23,k*3.2,5,c) for k,c in((1,('#d8e2f4',.05,0,0,.7)),(-1,('#101216',.08)))]; bx(6,6,5,3,0,4.2,(BU,.35),.3); cy(1.7,.6,3,0,6.9,AL); bx(2.6,.4,.3,3,0,7.3,NO,0); ci(4,5,-5,0,''); [bx(9,.64,.64,-17,(i-1)*2.54,3,OR,.08) for i in range(3)]; bx(2.5,8,2.5,-14,0,3,NO,.2); cms([(9,4,'l'),(9,-4,'r')])
@A_
def ultra():
    w=45; bx(w,1.6,20,0,0,13,(BU,.35),.2)
    for k in(-1,1): x=k*13; cy(8.2,12,x,-6.8,13.5,AL,'Y',.5); cy(7.2,.4,x,-12.9,13.5,('#25292b',.8),'Y',0); [to(7.2-i*1.4,.18,x,-13.1,13.5,AL,'Y') for i in range(1,5)]; [bx(13.6,.25,.25,x,-13.1,13.5+(i-3)*1.9 ,AL,0) for i in range(1,6)]
    tx('HC-SR04',2,0,-.95,20.6,BL,FACE); tx('T',2.6,-21,-.95,20,BL,FACE); tx('R',2.6,21,-.95,20,BL,FACE); [bx(.64,.64,10,(i-1.5)*2.54,-1.6,1,OR,.08) for i in range(4)]; bx(10.2,2.5,2.5,0,-1.8,4,NO,.2); bx(8,2,3,0,-1.6,12,AL,.8)
@A_
def flex():
    bx(76,7,.8,-4,0,1,('#1c1f21',.4),.1); [bx(5.5,5,.15,-34+i*7.2,0,1.5,('#d5a03a',.35,.8),.02) for i in range(10)]; bx(9,7.4,2,37,0,1.4,NO,.3); [bx(12,.8,.8,46,k*1.6,1.4,OR,.1) for k in(-1,1)]
@A_
def gant():
    c=('#3a4650',.95); bx(42,44,11,0,-12,6,c,5); bx(36,16,12,0,-40,6.4,('#262e35',.95),4)
    for i,(x,l) in enumerate(((-16,30),(-5.4,38),(5.4,35),(16,26))): cy(5,l,x,8+l/2,6,c,'Y',2); sp(5,x,8+l,6,c); bx(4,l+12,.7,x,4+l/2,11.4,(NO,.4),.1); [bx(3,2.4,.15,x,4+j*6,11.85,OR,.02) for j in range(int(l/6)+1)]
    o=cy(5.4,30,-27,-2,6,c,'Y',2); o.rotation_euler=(pi/2,0,.65); sp(5.4,-36,10,6,c); q=bx(4,30,.7,-28,-1,11.6,(NO,.4),.1,rz=.65); bx(22,15,1.6,0,-22,12.6,(VE,.35),.1); bx(9,9,1.6,-3,-22,14.2,NO,.1); [tu([(x,-3,11.8),(x*.7,-9,13),(x*.45,-15,13.6)],.5,(k,.4)) for x,k in((-16,RO),(-5.4,JA),(5.4,'#1f9d55'),(16,BU))]
@A_
def cam():
    pcb(25,24,VE,grain=8); bx(9,9,3,0,1.6,3.2,NO,.4); cy(3.6,3,0,1.6,5.8,NO); cy(2.4,.4,0,1.6,7.3,('#0a1630',.03)); cy(1.1,.2,0,1.6,7.5,('#2a4a90',.03)); bx(20,4,2.4,0,-9.4,3,NO,.3); [tu([(x,-11,2.6),(x,-24,2.6),(x+3,-38,7),(x+8,-52,2),(x+10,-64,1)],.6,BL) for x in [i*.9-7.6 for i in range(18)]]; cms([(-9,2,'c'),(9,2,'r'),(9,-3,'c')])
@A_
def webcam():
    bx(60,18,20,0,0,44,('#202427',.35),8); cy(9.4,3,0,-9,44,NO,'Y',.8); cy(7,1,0,-10.6,44,('#0a1220',.03),'Y'); to(8,.7,0,-10.6,44,AL,'Y'); sp(4,0,-9.6,44,('#101c34',.02),(1,.5,1)); cy(1,.5,17,-9.2,44,('#50ff90',.3,0,5),'Y'); [bx(.8,.6,7,-18+i*1.8,-9.1,44,NO,0) for i in range(4)]; bx(10,10,18,0,2,27,NO,2); bx(46,34,5,0,2,16,NO,2); bx(46,5,20,0,17,7,NO,2); tu([(20,9,40),(40,14,30),(48,6,3),(40,-20,1.6),(52,-34,1.6)],1.5,NO)
@A_
def ecran():
    bx(110,8,68,0,0,38,('#1a1d1f',.35),3); bx(102,.6,58,0,-4,39,('#050808',.05),.3); yeux(0,-4.5,40,16); bx(50,28,3,0,8,1.6,NO,1.4); bx(18,4,16,0,8,9,NO,1.4)
@A_
def audio():
    cy(42,16,0,0,9,('#24292c',.45),b=5,n=128); cy(36,1,0,0,17.4,('#3b4246',.85),b=.4,n=128); R=random.Random(1)
    for j in range(1,9):
        for i in range(j*7): a=2*pi*i/(j*7); cy(.7,.3,(9+j*3.1)*cos(a),(9+j*3.1)*sin(a),17.95,('#090a0b',.9),b=0,n=10)
    cy(8,1.2,0,0,18,('#1b1e20',.3)); to(8.6,.5,0,0,18.2,('#40e890',.3,0,4)); bx(2,5,4,0,0,18.9,BL,1) if 0 else tx('mic',5,0,0,18.7,BL); tu([(40,8,5),(60,8,3),(66,-14,1.6),(50,-36,1.6)],1.6,NO); bx(12,18,6,46,-44,3,NO,1.4,rz=.6)
# outils
@A_
def sd(): ex([(-11,-15),(11,-15),(11,11),(6,15),(-11,15)],1.4,0,0,1.2,(NO,.35),.25); bx(18,13,.1,0,-6,1.95,RO,.3); tx('64 Go',4.6,0,-4,2.03,BL); tx('micro SD',2.4,0,-9.4,2.03,BL); [bx(1.7,5,.1,-8+i*2.4,10,1.95,OR,.05) for i in range(6)]
@A_
def vis_(): 
    vis(-16,8,20,3,rz=.25); vis(-12,-6,14,3,rz=-.35); vis(-20,-16,10,3,rz=.1); ecrou(18,10); ecrou(24,-3); ecrou(13,-1) ; [ex(rond(6),1.2,x,y,.7,AL,.15,[rond(3)]) for x,y in((14,-15),(25,-16))]; [cy(3,6,x,y,3,OR,n=24) or cy(3.4,1.6,x,y,3,OR,n=24) or cy(1.8,.2,x,y,6.05,NO,b=0) for x,y in((2,18),(12,20))]
A['vis']=A.pop('vis_')
@A_
def fils():
    for i,c in enumerate((NO,BL,RO,JA,'#1f9d55',BU,'#7a3aa8','#e8720c')): y=(i-3.5)*4.4; s=(i-3.5)*2.2; tu([(-34,y,2),(-20,y,2),(-6,y+s*1.4,6+i*.5),(8,y-s,9-i*.4),(20,y,3),(34,y,2)],1.15,(c,.42)); [bx(14,2.6,2.6,k*39,y,2,NO,.3) for k in(-1,1)]; bx(7,.7,.7,-49,y,2,OR,.1); bx(1.5,1,1,46.2,y,2,OR,.1)
@A_
def plaque():
    W=('#f2f0e6',.5); bx(100,64,9,0,0,4.5,W,.8); bx(100.2,3,1.4,0,0,8.7,('#cfccc0',.6),0); h=[]; v=[];f=[]
    me=bpy.data.meshes.new('h')
    for i in range(36):
        for y in [2.4+4+j*2.7 for j in range(5)]+[-(6.4+j*2.7) for j in range(5)]+([26,28.7,-26,-28.7] if i%6!=5 else []):
            x=-46+i*2.63; k=len(v); v+=[(x-.65,y-.65,9.03),(x+.65,y-.65,9.03),(x+.65,y+.65,9.03),(x-.65,y+.65,9.03)]; f.append((k,k+1,k+2,k+3))
    me.from_pydata(v,[],f); o=bpy.data.objects.new('h',me); C.scene.collection.objects.link(o); reg(o,('#15181a',.8)); [bx(92,.5,.1,0,y,9.03,c,0) for y,c in((31,RO),(24,BU),(-24,RO),(-31,BU))]
    g=('#ff2a1a',.08,0,.6,.5); cy(3,5,-8,9,20,g); sp(3,-8,9,22.6,g); cy(3.6,1.2,-8,9,17.6,g); [cy(.35,9,-8+k*1.3,9,13,AL) for k in(-1,1)]
    tu([(12,12,9),(12,12,13),(13,12,14),(27,12,14),(28,12,13),(28,12,9)],.4,AL,False); cy(1.9,9,20,12,14,('#d9b98a',.45),'X',.8); [cy(1.95,.9,20+a,12,14,(c,.4),'X',0) for a,c in((-3,'#e8720c'),(-1,'#e8720c'),(1,'#5a3416'),(3,'#d9a441'))]
    tu([(-7,14,9),(-7,14,18),(0,20,24),(12,26,18),(14,28.7,9)],.8,(BU,.4)); tu([(28,17,9),(28,17,20),(34,-4,24),(36,-24,18),(36,-26,9)],.8,(RO,.4))
@A_
def roue():
    cy(30,18,0,0,30,('#16181a',.85),'Y',3,96); [bx(4,18.6,1.6,30.2*cos(a),0,30+30.2*sin(a),('#16181a',.9),.3,ry=pi/2-a) for a in [i*2*pi/30 for i in range(30)]]; cy(21,18.6,0,0,30,(JA,.4),'Y',1,96); cy(17,1,0,-9.2,30,('#c98c08',.45),'Y',.2,64); [bx(5,1.8,17,8.5*cos(a),-9.6,30+8.5*sin(a),(JA,.4),.5,ry=pi/2-a) for a in [i*2*pi/5+pi/2 for i in range(5)]]; cy(5,3,0,-10.4,30,(JA,.4),'Y',.6); cy(1.8,3.4,0,-10.6,30,NO,'Y')
    sp(9,50,-14,11,AL); cy(12,9,50,-14,18,NO,b=1); ex([(-20,-5),(20,-5),(20,5),(-20,5)],2.6,50,-14,23,NO,.4,[rond(2,-15,0),rond(2,15,0)])
@A_
def ressort():
    for y,n,R in((8,26,6),(-12,18,4.4)): L=n*1.7; tu([(-L/2+t*L/(n*14),y+R*cos(t*2*pi/14),R+1+R*sin(t*2*pi/14)) for t in range(n*14+1)],.75,AL); [to(R*.8,.75,k*(L/2+R*.9),y,R+1,AL,'Y') for k in(-1,1)]
@A_
def bobine():
    cy(30,30,0,0,45,('#d0561a',.4),'Y',1,96); [to(30,.9,0,y,45,('#e0641f',.32),'Y') for y in [-14+i*1.75 for i in range(17)]]; [ex(rond(44,n=96),3,0,k*17.5,45,('#20262a',.45),.5,[rond(12)]+[rond(8,27*cos(a),27*sin(a)) for a in [i*pi/3 for i in range(6)]],rot=FACE) for k in(-1,1)]; cy(13,34,0,0,45,NO,'Y') ; cy(10,35.6,0,0,45,('#0a0b0c',.9),'Y'); tu([(-30,-2,46),(-34,-10,24),(-46,-26,4),(-20,-44,1.4),(20,-46,1.4),(48,-34,1.4)],.95,('#e0641f',.32))
@A_
def corde():
    cy(16,10,0,0,20,('#cfe4ea',.12,0,0,.5),'Y',.4,96); [to(16,.45,0,-4.6+i*.92,20,('#dbeef2',.1,0,0,.4),'Y') for i in range(11)]; [ex(rond(20,n=96),2,0,k*6,20,('#1a5a9a',.35),.4,[rond(6)],rot=FACE) for k in(-1,1)]; tu([(16,0,20),(22,-8,8),(34,-14,1),(46,-26,.8),(60,-20,.8)],.4,('#dbeef2',.1,0,0,.3)); tx('0,8 mm',5,0,-7.2,31,BL,FACE)
@A_
def boule():
    B=('#fbfaf5',.35,0,0,0,.2); [sp(20,x,y,20,B) for x,y in((-24,-8),(24,-8),(2,34))]; 
    for x,y in((-24,-8),(24,-8)): cy(9,.8,x,y-19,20,('#2a86a0',.2),'Y',.2); cy(4.6,1,x,y-19.4,20,NO,'Y'); 
@A_
def baton():
    [ex([(-42,0)]+[(-42+4.6*(1-cos(a)),4.6*sin(a)) for a in [i*pi/16 for i in range(1,9)]]+[(42-4.6*(1-cos(a)),4.6*sin(a)) for a in [i*pi/16 for i in range(8,0,-1)]]+[(42,0)]+[(42-4.6*(1-cos(a)),-4.6*sin(a)) for a in [i*pi/16 for i in range(1,9)]]+[(-42+4.6*(1-cos(a)),-4.6*sin(a)) for a in [i*pi/16 for i in range(8,0,-1)]],1.6,x,y,z,('#dcb67e',.65),.2,rot=(0,0,r)) for x,y,z,r in((0,14,1,.1),(4,4,2.8,-.22),(-4,-6,1,.05),(0,20,1,-.05))]; cy(3,68,0,-20,4,(BU,.3),'X',.4,6); cy(3,10,-39,-20,4,('#dcb67e',.6),'X',0,24,r2=3) ; cy(3,8,-47.8,-20,4,('#dcb67e',.6),'X',0,24,r2=.7).rotation_euler=(0,-pi/2,0); sp(.8,-51.8,-20,4,NO)
@A_
def serre():
    R=('#b8261a',.4); [bx(7,8,64,-24,0,34,R,1.5),bx(46,8,8,-4,0,64,R,1.5),bx(46,8,8,-4,0,5,R,1.5)]; bx(12,10,4,14,0,11,AL,.8); cy(3,40,14,0,56,AL,n=24); tu([(14+3*cos(t*.6),3*sin(t*.6),38+t*.11) for t in range(330)],.35,AL,False); cy(7,3,14,0,35,AL); cy(6,9,14,0,64,R); cy(1.8,34,14,0,75,AL,'X'); [sp(2.8,14+k*17,0,75,AL) for k in(-1,1)]; bx(30,24,9,15,0,17.6,('#c89a5a',.6),.4); bx(30,24,9,15,0,27,('#a87840',.6),.4)
@A_
def fer():
    a=0; cy(6,54,20,0,9,(JA,.42),'X',2.4); cy(6.9,20,2,0,9,(NO,.7),'X',1.4); [to(6.9,.5,-6+i*3.2,0,9,NO,'X') for i in range(6)]; cy(3.4,24,-20,0,9,AL,'X',.4); cy(2.6,14,-38,0,9,CU,'X',.2); q=cy(2.6,8,-49,0,9,('#b9bec0',.25,1),'X',0,40,r2=.5); q.rotation_euler=(0,-pi/2,0); tu([(47,0,9),(60,0,8),(72,-10,2.2),(62,-30,2),(30,-34,2),(6,-30,2)],2,NO)
    [tu([(-30+k*12,8+k*1,.8+0),(-30+k*12,8+k*1,.8)],.1,AL,False) for k in()]; bx(8,26,2,-20,0,1.2,AL,.4); [bx(2.4,2.4,8,-20,k*7,5,AL,.4) for k in(-1,1)]; bx(8,26,2,30,0,1.2,AL,.4)
@A_
def etain():
    S=('#d4d8da',.22,1); cy(15,20,0,0,16,S,b=.4,n=96); [to(15.2,.75,0,0,7+i*1.45,S) for i in range(13)]; [ex(rond(21,n=96),2.4,0,0,z,(BU,.35),.4,[rond(6)]) for z in(5,27)]; cy(7,22,0,0,16,BU) if 0 else 0; tx('Sn  0,8 mm',4.6,0,12.8,28.3,BL); tu([(15,0,20),(24,-10,16),(34,-24,3),(18,-36,1),(-14,-34,1),(-32,-26,1),(-24,-20,1)],.8,S)
@A_
def metre():
    r=(pi/2-.35); bx(46,18,86,0,0,44,(JA,.45),5); bx(40,2,78,0,-8.6,44,NO,3); bx(34,1,20,0,-9.8,70,('#a9b89a',.15),.6); tx('5.02',14,1,-10.4,70,NO,FACE); cy(12,5,0,-11,40,('#2b3033',.4),'Y',1); bx(2.6,3,19,0,-14,40,('#3c4347',.4),.8,ry=-.6); bx(1,.4,5,-4.2,-15.6,46,BL,0,ry=-.6)
    for i in range(12): a=i*pi/6; bx(.7,.3,2.4,15*sin(a),-9.8,40+15*cos(a),BL,0,ry=a)
    [cy(3.2,2.4,x,-10,12,c,'Y',.4) or cy(1.6,.4,x,-11.3,12,('#050505',.9),'Y') for x,c in((-12,NO),(0,NO),(12,RO))]; tx('V',5,-17,-9.8,52,BL,FACE); tx('Ω',5,17,-9.8,52,BL,FACE)
    for x,c in((0,NO),(12,RO)): cy(2.6,10,x,-15,12,c,'Y',.5); s=1 if x else -1; tu([(x,-20,12),(x,-28,11),(x+s*14,-38,2),(x+s*34,-30,1.4),(x+s*40,-22,1.4)],1.3,(c,.4)); k=cy(2.6,30,x+s*42,-8,2.8,c,'Y',.8); cy(.8,10,x+s*42,11,2.8,AL,'Y',.3)
@A_
def pince():
    R=(RO,.4)
    for k in(-1,1): tu([(0,0,4),(k*5,-10,4),(k*13,-26,4),(k*13,-46,4),(k*9,-62,4)],3.4,R); ex([(-2*k,-4),(k*7,-6),(k*8,4),(k*5,20),(k*1,34),(0,34),(k*.3,8)][::k],3.4,0,0,4+k*.6,AL,.4)
    cy(5,9,0,0,4.5,AL); bx(6,.9,.4,0,0,9.1,NO,0); [cy(.9+i*.25,6,0,14+i*4.6,4,NO,b=0,n=20) for i in range(4)]; tu([(-22,30,2),(0,28.5,4),(20,30,3),(34,22,1.6)],1.5,(BU,.4)); tu([(-22,30,2),(-30,30.6,1.4)],.8,CU,False)
@A_
def tournevis():
    G=('#12734a',.35); cy(7,34,-24,10,8,G,'X',2.6,10); cy(5.6,5,-6,10,8,NO,'X',.6); cy(2.2,42,17,10,8,AL,'X',.2); bx(6,3.4,1.4,39,10,8,AL,.2)
    for i,(L,r) in enumerate(((52,2),(42,1.6),(33,1.25),(25,.9))): y=-6-i*7.5; tu([(-20,y+9*.7,r+.3),(-20,y+2,r+.3),(-19,y,r+.3),(-17,y,r+.3),(-17+L,y,r+.3)],r,('#33383b',.35,1),False)
@A_
def lunettes():
    V=('#dff0f6',.03,0,0,.93); N=('#1c5fa8',.35)
    for k in(-1,1):
        P=[(k*(18+16*cos(a)*(1.0 if cos(a)*1>0 else .85)),12*sin(a)*(1 if sin(a)>0 else 1.15)) for a in [i*pi/24 for i in range(48)]][::k]
        ex(P,1.2,0,-1.5*0,16,V,.2,rot=(pi/2-.12,0,0)); tu([(x,0,16+y) for x,y in P],1.3,N,True,True); tu([(k*35,0,20),(k*39,4,21),(k*39,24,20),(k*38,46,18),(k*37,60,10)],1.7,N)
    tu([(-4,0,18),(0,-1,20.5),(4,0,18)],1.6,N)
@A_
def gaine():
    for i,(c,r,L) in enumerate(((NO,5,60),(RO,4,60),(BU,3.2,60),(JA,2.5,60),('#1f9d55',1.9,60))): y=22-sum((5,4,3.2,2.5,1.9)[:i])*2.5-r; o=ex(rond(r,n=40),L,0,y,r,(c,.5),.05,[rond(r*.82,n=40)],rot=(pi/2,0,pi/2+(i-2)*.04))
    tu([(-46,-24,1.6),(-20,-24,1.6)],1.6,(RO,.4),False); tu([(6,-24,1.6),(34,-24,1.6)],1.6,(BU,.4),False); cy(2.5,18,-8,-24,2.4,(NO,.45),'X',.8)
# scènes du guide
def brins(x0,x1,y=0,z=5,tors=0,ev=0,r=.55,n=7):
    for i in range(n):
        a0=i*2*pi/6; k=0 if i==6 else 1.25; tu([(x0+(x1-x0)*t/14,y+k*(1+ev*t/14)*cos(a0+tors*t/14),z+k*(1+ev*t/14)*sin(a0+tors*t/14)) for t in range(15)],r,CU)
def gaine_f(x0,x1,c=RO,y=0,z=5): cy(3.4,x1-x0,(x0+x1)/2,y,z,(c,.42),'X',.3)
def machoire(x,y=0):
    for k in(-1,1): ex([(-9,0),(9,0),(6,26),(-6,26)][::1] if k>0 else [(-9,0),(-6,-26),(6,-26),(9,0)],3,x,y+k*2.2,5,AL,.5,rot=(0,0,0)); 
    for k in(-1,1): tu([(x,y+k*24,5),(x+2,y+k*34,6),(x+4,y+k*46,8)],4,(RO,.4))
@A_
def gfil1(): gaine_f(-42,40); brins(40,41); machoire(18)
@A_
def gfil2(): gaine_f(-42,12); brins(12,34,ev=.25); gaine_f(34,50); brins(50,50.6); ex([(0,-1.4),(14,-1.4),(14,-4),(22,0),(14,4),(14,1.4),(0,1.4)],1,30,-14,1,('#0f6340',.4),.2)
@A_
def gfil3(): gaine_f(-42,8); brins(8,40,tors=5,r=.62); tu([(24+7*cos(a),-1+9*sin(a)*.0+7*sin(a)*.3-10,1.2+0*a) for a in []] or [(16,-13,1),(24,-15,1),(32,-13,1)],.7,('#0f6340',.4)); ex([(0,-2.4),(5,0),(0,2.4)],1,33,-12.6,1,('#0f6340',.4),.2,rot=(0,0,.35))
@A_
def gfil4():
    gaine_f(-42,8); cy(1.9,30,23,0,5,('#d4d8da',.18,1),'X',.5); q=cy(2.4,34,38,0,20,CU,'X',.3); q.rotation_euler=(0,pi/2-.95,0); q.location=(36.5,0,20.8); p=cy(5,26,54,0,46,(JA,.4),'X',1.4); p.rotation_euler=(0,pi/2-.95,0); tu([(6,-30,1.2),(14,-18,2),(21,-4,6.4)],.8,('#d4d8da',.2,1))
@A_
def gfil5(): gaine_f(-46,-10); gaine_f(12,48,BU); cy(1.8,24,1,.6,5,('#d4d8da',.18,1),'X',.5); sp(2.7,1,0,5.4,('#d4d8da',.15,1),(3.4,1,1))
@A_
def gfil6():
    gaine_f(-46,-10); gaine_f(12,48,BU); cy(4.3,36,1,0,5,(NO,.42),'X',1.4); [tu([(x,-18,1),(x-2.4,-14.6,1),(x+2.4,-11.4,1),(x,-8,1)],.75,('#e8500c',.3,0,1.2)) for x in(-8,1,10)]
def coupe(prof,arr=False):
    W=('#d9ae74',.65); L=18; r=2.6; R=r*(1.7 if arr else .92)
    for k in(-1,1): bx(22-R,16,24,k*(11+R/2),8,12,W,.3)
    if arr: [bx(1.6,5,1.4,k*(3.6+.3*(i%2)),2,5+i*3.4,('#8a5c28',.8),.4,rx=i) for i in range(5) for k in(-1,1)]
    bx(44,14,24,0,11,12,W,.3); z=24+prof; cy(5,4.6,0,2,z+2.3,AL,b=.5); cy(2.8,.4,0,2,z+4.6,NO,b=0,n=6); cy(r*.8,L,0,2,z-L/2,AL); tu([(r*.9*cos(t*.6),2+r*.9*sin(t*.6),z-.6-t*.105) for t in range(int(L*9))],.42,AL,False)
@A_
def gvis1(): coupe(9)
@A_
def gvis2(): coupe(0)
@A_
def gvis3(): coupe(-1.6,True); 
def piece_(m,h=22,z=0,c=None):
    n=int(h/1.1)
    for i in range(n): f=1-.35*max(0,(i-n*.35)/(n*.65)); (cy(14*f,1.05,0,0,z+.55+i*1.1,(c or ('#d0561a' if i%2 else '#e88a4e'),.45),b=.3))
@A_
def gstl():
    import mathutils
    bpy.ops.mesh.primitive_cone_add(radius1=16,radius2=10,depth=26,vertices=14,location=(0,0,13)); o=C.object; reg(o,('#9ccbb4',.4)); e=o.copy(); e.data=o.data.copy(); C.scene.collection.objects.link(e); q=e.modifiers.new('w','WIREFRAME'); q.thickness=.55; reg(e,('#0c5a38',.4))
@A_
def gtranches(): [cy(16-i*.62,1.5,0,0,1+i*2.7,(('#d0561a' if i%2 else '#e88a4e'),.45),b=.4,n=96) for i in range(10)]
@A_
def gimprimante():
    bx(84,84,8,0,0,5,('#1d2124',.45),2); [cy(1.1,20,x,-10,11,AL,'Y') for x in(-14,14)]; bx(56,56,2.4,0,-6,13,('#2c3237',.35),.6); [bx(6,6,86,k*38,14,48,('#24292c',.4),1) for k in(-1,1)]; bx(82,6,6,0,14,91,('#24292c',.4),1); bx(74,4,5,0,10,58,AL,.6); bx(18,14,20,4,4,58,(JA,.4),2); cy(4.4,4,4,-3.6,60,NO,'Y'); cy(2.6,6,4,2,45.6,OR,r2=1,b=0).rotation_euler=(pi,0,0); tu([(4,4,68),(6,8,84),(16,14,100),(28,16,104)],1,('#e0641f',.35)); cy(17,9,30,18,104,('#e0641f',.4),'X',.5); [cy(20,1.8,30+k*6,18,104,NO,'X',.4) for k in(-1,1)]
    for i in range(24): cy(12.4-i*.16,1.12,4,-4,14.8+i*1.15,(('#d0561a' if i%2 else '#dd6a2c'),.45),b=.3)
    bx(16,1.2,9,28,-42.4,6,('#8df0c4',.2,0,1),.4)
# idées de la page IA
@A_
def iconsigne():
    P=[(-34,-12),(-34,20),(-30,24),(30,24),(34,20),(34,-12),(30,-16),(-10,-16),(-22,-28),(-20,-16),(-30,-16)]; ex(P[::-1],7,0,0,30,('#12734a',.4),1.4,rot=FACE); [bx(w,1.4,3.4,(w-48)/2,-4.2,30+y,BL,.6) for w,y in((48,14),(48,4),(30,-6))]
@A_
def imemoire():
    for i in range(5): c=(JA,'#f7d571',BL,'#9ccbb4',JA)[i]; bx(54,1.4,34,0,18-i*7,21+i*.0,(c,.5),.5,rx=-.12); bx(14,1.6,6,-18+i*9,18-i*7+2.3,40,(c,.5),.5,rx=-.12)
    bx(62,46,16,0,4,8,('#8a5a30',.55),1.4); bx(20,.6,7,0,-19.3,9,BL,.3); tx('Notes',5,0,-19.8,9,NO,FACE)
@A_
def ioutils():
    ex([(-34,-4),(12,-4)]+[(24+13*cos(a),13*sin(a)) for a in [-2.8+i*.13 for i in range(19)]]+[(25,-5),(17,-3.6),(15,0),(17,3.6),(25,5)]+[(24+13*cos(a),13*sin(a)) for a in [.42+i*.13 for i in range(19)]]+[(12,4),(-34,4)]+[(-34-4.4*sin(a),4.4*cos(a)) for a in [i*pi/10 for i in range(1,10)]],5,0,4,3,AL,1,rot=(0,0,.5)); g=('#ff2a1a',.08,0,.6,.5); cy(6,10,20,-18,10,g); sp(6,20,-18,15,g); cy(7,2,20,-18,5,g); [cy(.7,5,20+k*2,-18,2,AL) for k in(-1,1)]; servo('SG90',BU,.8,True,False,-22,-22,cable=False)
@A_
def iaffiner():
    bx(72,46,8,0,0,5,('#22282b',.45),2)
    for i,(p) in enumerate((-10,8,-2,12)): x=(i-1.5)*16; bx(2.4,36,.5,x,0,9.1,('#050606',.8),.2); bx(9,6,6,x,p,12,(('#12734a',JA,RO,BU)[i],.35),1.4); bx(8,.8,.5,x,p,15.1,BL,.1); [bx(3,.4,.2,x+5.4,-16+j*4,9.1,BL,0) for j in range(9)]
@A_
def izero():
    N=[(-34,y) for y in(-15,0,15)]+[(0,y) for y in(-24,-8,8,24)]+[(34,y) for y in(-9,9)]
    for a in N:
        for b in N:
            if 0<b[0]-a[0]<40: tu([(a[0],0,34+a[1]),(b[0],0,34+b[1])],.65,('#9ccbb4',.4),False)
    for x,y in N: sp(5.6,x,0,34+y,(('#e0641f' if x<0 else JA if x==0 else '#12a060'),.28))
    [cy(1.6,9,x,0,4,AL) or cy(5,1.6,x,0,.8,AL) for x in()]
VUE.update({k:(.25,-1,1.0) for k in 'gfil1 gfil2 gfil3 gfil4 gfil5 gfil6'.split()}); VUE.update({k:(.35,-1,.35) for k in 'gvis1 gvis2 gvis3 iconsigne izero'.split()}); VUE['iaffiner']=(.4,-1,1)
