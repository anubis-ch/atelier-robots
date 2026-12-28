# Refaire les images

Les images du site sont calculées dans Blender 5.3, à partir des modèles 3D du projet. Rien n'est une photo.

1. Depuis le dossier du projet : `node rendus/serveur.mjs`, puis ouvre http://127.0.0.1:8792. Les robots sont enregistrés dans `rendus/glb/`.
2. Mets dans `rendus/tex/` : `oak_veneer_01` (`_diff.jpg`, `_rough.jpg`, `_nor.jpg`) et l'éclairage `studio_small_09` sous le nom `studio.hdr`. Ils viennent de polyhaven.com, licence CC0.
3. Depuis `rendus/` : `blender -b --factory-startup -P rendu.py -- MODE NOMS`, avec les modes `hero`, `etape`, `piece`, `stl`, `carte` et `comp`.
4. Depuis `rendus/` : `python convertir.py`, puis `npm run construire` dans le dossier du projet.

Coucou se refait à part, sans textures, depuis `rendus/` : `blender -b -P coucou.py -- hero,0,1,2,3`, puis `python convertir.py`.

Noms pour `comp` : pile1,pile4,ampoule,pot,ldr,trans,accus,alim,alimpi,anneau,audio,baton,batterie,bobine,boule,bouton,buzzer,cam,chargeur,codeur,condo,conv,corde,ctl,dfp,drv,ds,ecran,etain,fer,fils,flex,fusible,gaine,gant,gfil1,gfil2,gfil3,gfil4,gfil5,gfil6,gimprimante,gros,gstl,gtranches,gvis1,gvis2,gvis3,hp,hum,iaffiner,iconsigne,imemoire,inter,ioutils,ir5,izero,led,lev,lum,lunettes,metre,moteur,mpu,nema,oled,patte2,patte3,pc,pca,pile9,pince,plaque,radar,res,ressort,roue,sd,serre,servo,servo3,sts,tb,tof,tournevis,ultra,urgence,vide,vis,webcam
