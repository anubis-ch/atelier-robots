# Calcule les images du site dans Blender (5.3). Voir LISEZMOI.md.
import sys,bpy,json,os,math,base64,gzip,struct,time
from mathutils import Vector
S=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')+'/'
a=sys.argv[sys.argv.index('--')+1:]; mode=a[0]; ids=a[1].split(','); 
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'
try:
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
    for d in p.devices: d.use=d.type=='OPTIX'
    sc.cycles.device='GPU'
except Exception as e: print('CPU',e)
sc.cycles.samples=96 if mode=='hero' else 48; sc.cycles.use_denoising=True; r.use_persistent_data=True; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.35 if mode in('hero','carte') else .05
if mode=='comp': sc.view_settings.look='AgX - Punchy'; sc.view_settings.exposure=.38
r.image_settings.file_format='JPEG'; r.image_settings.quality=93
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; e=nt.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(S+'tex/studio.hdr'); bg=next(n for n in nt.nodes if n.type=='BACKGROUND'); nt.links.new(e.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.75
def lampe(pos,en,ta,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA'); l.energy=en; l.size=ta; l.color=col; o=bpy.data.objects.new('l',l); o.location=pos; o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
lampe((-3.2,-3,4.6),230,1.6,(1,.95,.88)); lampe((3.5,1.8,2.6),90,1.2,(.85,.93,1))
cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); sc.collection.objects.link(cam); sc.camera=cam; cd.lens=70
# sol
m=bpy.data.materials.new('sol'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; bois=mode in('hero',)
bpy.ops.mesh.primitive_plane_add(size=16 if bois else 60); sol=bpy.context.object; sol.name='sol'; sol.data.materials.append(m)
if bois:
    co=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(2.6,2.6,2.6); n.links.new(co.outputs['UV'],mp.inputs[0])
    def tx(f,c=False):
        t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(S+'tex/oak_veneer_01_'+f+'.jpg'); n.links.new(mp.outputs[0],t.inputs[0])
        if not c: t.image.colorspace_settings.name='Non-Color'
        return t.outputs[0]
    n.links.new(tx('diff',1),b.inputs['Base Color']); n.links.new(tx('rough'),b.inputs['Roughness']); nm=n.nodes.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=.6; n.links.new(tx('nor'),nm.inputs[1]); n.links.new(nm.outputs[0],b.inputs['Normal'])
else: b.inputs['Base Color'].default_value=(.70,.745,.69,1); b.inputs['Roughness'].default_value=.6
if bois: # mur flou derrière
    bpy.ops.mesh.primitive_plane_add(size=40,location=(0,9,0),rotation=(math.pi/2,0,.35)); mu=bpy.context.object; mm=bpy.data.materials.new('mur'); mm.use_nodes=True; mm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.10,.21,.17,1); mu.data.materials.append(mm); mu.name='mur'
def realiste(mat,r0=.012):
    if not mat or not mat.use_nodes or mat.get('ok'): return
    mat['ok']=1; n=mat.node_tree; b=next((x for x in n.nodes if x.type=='BSDF_PRINCIPLED'),None)
    if not b: return
    if b.inputs['Alpha'].default_value<.99 and not b.inputs['Alpha'].is_linked:
        b.inputs['Alpha'].default_value=1; b.inputs['Subsurface Weight'].default_value=.6; b.inputs['Emission Strength'].default_value=1.3
    be=n.nodes.new('ShaderNodeBevel'); be.samples=6; be.inputs[0].default_value=r0; s=be.outputs[0]
    if mode not in('comp','carte') and not b.inputs['Metallic'].is_linked and b.inputs['Metallic'].default_value<.4 and not b.inputs['Base Color'].is_linked and b.inputs['Emission Strength'].default_value<.01 or mat.name.startswith('stl'):
        c=n.nodes.new('ShaderNodeNewGeometry'); wv=n.nodes.new('ShaderNodeTexWave'); wv.bands_direction='Z'; wv.inputs['Scale'].default_value=22 if mode!='stl' else 16; n.links.new(c.outputs['Position'],wv.inputs[0]); bp=n.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.10; bp.inputs['Distance'].default_value=.006; n.links.new(wv.outputs[1],bp.inputs['Height']); n.links.new(s,bp.inputs['Normal']); s=bp.outputs[0]
    if not b.inputs['Normal'].is_linked: n.links.new(s,b.inputs['Normal'])
def coins(os): return [o.matrix_world@Vector(c) for o in os for c in o.bound_box]
def photo(os,dest,dirv=(.62,-1,.5),l=520,h=390,marge=1.06):
    if not os: print('VIDE',dest); return
    bpy.context.view_layer.update(); P=coins(os); z=min(p.z for p in P); sol.location.z=z-.001
    lo=Vector([min(p[i] for p in P) for i in range(3)]); hi=Vector([max(p[i] for p in P) for i in range(3)]); c=(lo+hi)/2; sol.location.x,sol.location.y=c.x,c.y
    r.resolution_x,r.resolution_y=l,h; d=Vector(dirv).normalized(); cam.rotation_euler=d.to_track_quat('Z','Y').to_euler(); bpy.context.view_layer.update()
    q=[x for p in P for x in c+(p-c)*marge]; co,_=cam.camera_fit_coords(bpy.context.evaluated_depsgraph_get(),q); cam.location=co
    D=(cam.location-c).length; cd.clip_end=1000; cd.dof.use_dof=mode=='hero'; cd.dof.focus_distance=D-.2; cd.dof.aperture_fstop=1.6
    r.filepath=dest; bpy.ops.render.render(write_still=True)
def vider():
    for o in list(sc.objects):
        if o.get('sujet'): bpy.data.objects.remove(o,do_unlink=True)
def normer(os,racine,t=2.0):
    bpy.context.view_layer.update(); P=coins(os); k=t/max(max(p[i] for p in P)-min(p[i] for p in P) for i in range(3)); 
    for o in racine: o.scale*=k; o.location*=k
    bpy.context.view_layer.update()
os.makedirs(S+'out',exist_ok=True); info=json.load(open(S+'glb/info.json'))
for id in ids:
    t0=time.time(); vider()
    if mode=='stl':
        for x in json.load(open(S+'../src/pieces.json',encoding='utf8'))[id]:
            vider(); D=gzip.decompress(base64.b64decode(x['stl'])) if x['stl'][:3]=='H4s' else base64.b64decode(x['stl']); nb=struct.unpack_from('<I',D,80)[0]; V={};F=[]
            for i in range(nb):
                f=struct.unpack_from('<12f',D,84+50*i); F.append([V.setdefault(tuple(round(q,4) for q in f[3+3*j:6+3*j]),len(V)) for j in range(3)])
            F=[f for f in F if len(set(f))==3]; me=bpy.data.meshes.new('m'); me.from_pydata(list(V),[],F); me.update(); o=bpy.data.objects.new('m',me); o['sujet']=1; sc.collection.objects.link(o)
            ms=bpy.data.materials.get('stl') or bpy.data.materials.new('stl'); ms.use_nodes=True; bb=ms.node_tree.nodes['Principled BSDF']; bb.inputs['Base Color'].default_value=(.80,.27,.015,1); bb.inputs['Roughness'].default_value=.42; realiste(ms); me.materials.append(ms); normer([o],[o],1.8); photo([o],f"{S}out/stl-{id}-{x['nom']}.jpg",(.5,-1,.85),440,330)
    elif mode=='comp':
        sys.path.insert(0,S); import comps
        comps.OB.clear()
        try: comps.A[id]()
        except Exception as ex:
            import traceback; print('ERREUR',id,traceback.format_exc()[-400:],flush=True)
        L=list(comps.OB)
        for o in L: o['sujet']=1
        normer(L,L)
        for o in L:
            for ms in o.material_slots: realiste(ms.material,.006)
        photo(L,f'{S}out/comp-{id}.jpg',comps.VUE.get(id,comps.V1),520,390,1.04)
    else:
        bpy.ops.import_scene.gltf(filepath=S+f"glb/{'carte-' if mode=='carte' else ''}{id}.glb"); obs=list(bpy.context.selected_objects)
        for o in obs: o['sujet']=1
        me=[o for o in obs if o.type=='MESH']; normer(me,[o for o in obs if not o.parent])
        for o in me:
            for ms in o.material_slots: realiste(ms.material,.012 if mode!='carte' else .004)
        if mode=='carte': 
            from mathutils import Matrix
            for o in [o for o in obs if not o.parent]: o.matrix_world=Matrix.Rotation(-math.pi/2,4,'X')@o.matrix_world
        if mode=='hero': photo(me,f'{S}out/hero-{id}.jpg',(.6,-1,.38),1120,840,1.06)
        elif mode=='carte': photo(me,f'{S}out/carte-{id}.jpg',(.3,-1,1.0),800,600)
        else:
            N=info[id]['n']; num=lambda o:int(o.name[1:].split('_')[0]) if o.name[1]!='x' else -1; G={i:[o for o in me if num(o)==i] for i in range(N)}
            def voir(s):
                for o in me: o.hide_render=o not in s
            if mode=='piece':
                for i in range(N): voir(G[i]); photo(G[i],f'{S}out/piece-{id}-{i}.jpg',l=400,h=300)
            else:
                
                PA=bpy.data.materials.get('pale') or bpy.data.materials.new('pale'); PA.use_nodes=True; PA.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.72,.72,.70,1); av=0; or_={o:[m.material for m in o.material_slots] for o in me}
                for j,k in enumerate(info[id]['etapes']):
                    s=[o for i in range(min(k,N)) for o in G[i]]; voir(s)
                    for i in range(N):
                        for o in G[i]:
                            for q,m0 in zip(o.material_slots,or_[o]): q.material=m0 if i>=av or av>=k else PA
                    if k>av: av=k
                    photo(s,f'{S}out/etape-{id}-{j}.jpg',l=600,h=450)
    print('OK',mode,id,round(time.time()-t0,1),flush=True)
