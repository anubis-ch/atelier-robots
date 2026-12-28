# À lancer depuis rendus/ : réduit out/*.jpg en WebP dans src/photos/
from PIL import Image; import glob,os,sys
O='../src/photos/'; n=0
for f in glob.glob('out/*.jpg'):
    k=os.path.basename(f)[:-4]; im=Image.open(f); g=k.split('-')[0]
    W={'hero':960,'coucou':640,'carte':520,'comp':480,'etape':560,'piece':320,'stl':400}[g]
    im.resize((W,W*3//4),Image.LANCZOS).save(O+k+'.webp',quality=80,method=6); n+=1
    if g=='hero': im.resize((220,165),Image.LANCZOS).save(O+'mini-'+k[5:]+'.webp',quality=80)
print(n,sum(os.path.getsize(x) for x in glob.glob(O+'*'))//1024,'Ko')
