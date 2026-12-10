import * as THREE from 'three';
import {FontLoader} from 'three/addons/loaders/FontLoader.js';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';

/** Isolated, seekable proof. No production footage, Shopify intro, commercial
 * GLB, RAF, wall clock or random phase is created/changed by this module.
 * The fixture font is Helvetiker Bold (MAGENTA/MgOpen), NOT Poppins or Impact.
 */
export type ScenePose = {x:number;y:number;z:number;scale:number;rotateX:number;rotateY:number;rotateZ:number};
export type ScreenRect = {x:number;y:number;width:number;height:number};
export type ThreeSceneOptions = {
 canvas?: HTMLCanvasElement;
 width?: number;
 height?: number;
 fontData?: unknown;
 fontUrl?: string;
 backgroundTexture?: THREE.Texture;
 sourceImage?: CanvasImageSource;
 transmission?: number;
 glassText?: string;
 showPhone?: boolean;
 showOrbit?: boolean;
 phonePose?: Partial<ScenePose>;
 titlePose?: Partial<ScenePose>&{maxWidth?:number;safeRect?:ScreenRect|null};
};

export async function createThreeScene(options: ThreeSceneOptions = {}) {
 const width=options.width??540,height=options.height??960;
 if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1)throw Error('Positive integer scene dimensions are required.');
 const fontLoader=new FontLoader();
 const font=options.fontData?fontLoader.parse(options.fontData as any):await fontLoader.loadAsync(options.fontUrl??new URL('./fonts/helvetiker_bold.typeface.json', import.meta.url).href);
 const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
 const ownG=<T extends THREE.BufferGeometry>(v:T)=>{geometries.add(v);return v;};
 const ownM=<T extends THREE.Material>(v:T)=>{materials.add(v);return v;};
 const ownT=<T extends THREE.Texture>(v:T)=>{textures.add(v);return v;};
 const webglCanvas=document.createElement('canvas');
 const renderer=new THREE.WebGLRenderer({canvas:webglCanvas,antialias:true,alpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(1);renderer.setSize(width,height,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
 renderer.setClearColor(0x000000,0);
 const canvas=options.canvas??document.createElement('canvas');canvas.width=width;canvas.height=height;
 const snapshot=canvas.getContext('2d',{alpha:true});if(!snapshot)throw Error('A 2D snapshot canvas is required.');
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,width/height,.1,80);
 camera.position.set(0,0,11.4);camera.lookAt(0,0,0);
 const phonePose={x:.95,y:-2.3,z:.35,scale:.48,rotateX:-.10,rotateY:-.23,rotateZ:-.025,...options.phonePose};
 const titlePose={x:0,y:2.25,z:.45,scale:1,rotateX:-.08,rotateY:0,rotateZ:0,maxWidth:2.8,...options.titlePose};
 const titleSafeRect=options.titlePose?.safeRect===null?null:options.titlePose?.safeRect??{x:32*width/540,y:84*height/960,width:476*width/540,height:104*height/960};

 // A procedural studio provides real specular reflections without a remote HDR.
 const studio=new THREE.Scene();studio.background=new THREE.Color('#11191e');
 function studioPanel(x:number,y:number,z:number,w:number,h:number,color:string,intensity:number){
  const mesh=new THREE.Mesh(ownG(new THREE.PlaneGeometry(w,h)),ownM(new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide})));mesh.position.set(x,y,z);mesh.lookAt(0,0,0);mesh.material.color.multiplyScalar(intensity);studio.add(mesh);
 }
 studioPanel(-4,2,2,2,7,'#eff8ff',5);studioPanel(4,1,0,2,6,'#9ccef1',3.3);studioPanel(0,5,-1,7,2,'#fff5df',4.1);studioPanel(1,-3,3,4,1,'#e8f5ff',1.8);
 const pmrem=new THREE.PMREMGenerator(renderer);const envTarget=pmrem.fromScene(studio,.035);scene.environment=envTarget.texture;
 const ambient=new THREE.HemisphereLight(0xe9f4ff,0x1e2731,1.3);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xfff4e2,2.2);key.position.set(-3,5,6);scene.add(key);
 const rim=new THREE.PointLight(0x9ed0ef,32,25,2);rim.position.set(4,1,3);scene.add(rim);

 const roundShape=(w:number,h:number,r:number)=>{
  const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s;
 };
 const roundedSolid=(w:number,h:number,d:number,r:number)=>{
  const g=new THREE.ExtrudeGeometry(roundShape(w,h,r),{depth:d,steps:1,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:4,curveSegments:12});g.translate(0,0,-d/2);return ownG(g);
 };

 let createdSourceTexture:THREE.Texture|null=null;
 let bg=options.backgroundTexture;
 if(!bg&&options.sourceImage){bg=createdSourceTexture=ownT(new THREE.Texture(options.sourceImage as any));bg.colorSpace=THREE.SRGBColorSpace;bg.needsUpdate=true;}
 if(!bg){
  const pattern=document.createElement('canvas');pattern.width=720;pattern.height=1280;const c=pattern.getContext('2d')!;
  c.fillStyle='#10191f';c.fillRect(0,0,720,1280);const gradient=c.createLinearGradient(0,0,720,1280);gradient.addColorStop(0,'#233b48');gradient.addColorStop(.48,'#0b131a');gradient.addColorStop(1,'#233443');c.fillStyle=gradient;c.fillRect(0,0,720,1280);
  c.strokeStyle='rgba(190,219,235,.20)';c.lineWidth=9;for(let x=-900;x<1000;x+=145){c.beginPath();c.moveTo(x,0);c.lineTo(x+900,1280);c.stroke();}
  bg=ownT(new THREE.CanvasTexture(pattern));bg.colorSpace=THREE.SRGBColorSpace;
 }
 const distance=camera.position.z+3,bgH=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*distance;
 const background=new THREE.Mesh(ownG(new THREE.PlaneGeometry(bgH*width/height,bgH)),ownM(new THREE.MeshBasicMaterial({map:bg,toneMapped:false,depthWrite:true})));background.position.z=-3;scene.add(background);

 const glass=ownM(new THREE.MeshPhysicalMaterial({color:'#eaf4fa',metalness:0,roughness:.075,transmission:options.transmission??1,thickness:.34,ior:1.38,clearcoat:.65,clearcoatRoughness:.055,envMapIntensity:1.05,attenuationDistance:3,attenuationColor:'#e8f3fa',dispersion:.012}));
 const titleGeometry=ownG(new TextGeometry(options.glassText??'CREA',{font,size:.91,depth:.30,curveSegments:16,bevelEnabled:true,bevelThickness:.038,bevelSize:.026,bevelSegments:5}));
 titleGeometry.computeBoundingBox();titleGeometry.center();const box=titleGeometry.boundingBox!;const title=new THREE.Mesh(titleGeometry,glass);
 const fit=Math.min(1,titlePose.maxWidth/(box.max.x-box.min.x));title.scale.setScalar(fit*titlePose.scale);title.position.set(titlePose.x,titlePose.y,titlePose.z);scene.add(title);

 function textureFrom(paint:(c:CanvasRenderingContext2D,w:number,h:number)=>void,w=768,h=1536){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d')!,w,h);const texture=ownT(new THREE.CanvasTexture(c));texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return{canvas:c,texture};}
 function rounded(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){c.beginPath();c.roundRect(x,y,w,h,r);}
 function paintScreen(c:CanvasRenderingContext2D,w:number,h:number,t:number){
  c.clearRect(0,0,w,h);c.fillStyle='#f2efe6';c.fillRect(0,0,w,h);c.fillStyle='#192731';c.font='500 28px Inter, sans-serif';c.fillText('9:41',48,69);c.textAlign='right';c.fillText('●  ▰',w-46,69);c.textAlign='left';
  c.font='600 34px Inter, sans-serif';c.fillText('Your assistant',48,178);c.font='400 25px Inter, sans-serif';c.fillStyle='#53636c';c.fillText('Connected · ready to help',48,224);c.strokeStyle='#ced5d4';c.lineWidth=2;c.beginPath();c.moveTo(42,266);c.lineTo(w-42,266);c.stroke();
  const user='Can you help with my order?';const n=Math.min(user.length,Math.max(0,Math.floor((t-.4)*23)));rounded(c,112,340,w-160,150,29);c.fillStyle='#17394d';c.fill();c.fillStyle='#f6f3e8';c.font='400 29px Inter, sans-serif';c.fillText(user.slice(0,n),140,405);
  if(t>=1.9){rounded(c,42,558,w-130,238,29);c.fillStyle='#dbe6e7';c.fill();c.fillStyle='#1d323e';c.font='500 29px Inter, sans-serif';c.fillText('Of course.',72,620);c.font='400 27px Inter, sans-serif';c.fillText('Tell me what you need and',72,670);c.fillText('I will guide your next step.',72,713);c.font='400 20px Inter, sans-serif';c.fillStyle='#6f7d83';c.fillText('Just now',72,761);}
  if(t>=3.5){rounded(c,42,861,w-84,171,24);c.strokeStyle='#94acb8';c.lineWidth=2;c.stroke();c.fillStyle='#233e4e';c.font='600 27px Inter, sans-serif';c.fillText('Conversation organized',72,922);c.font='400 24px Inter, sans-serif';c.fillText('Context stays with your team.',72,974);}
  rounded(c,34,h-180,w-68,92,37);c.fillStyle='#ffffff';c.fill();c.strokeStyle='#ced7d8';c.lineWidth=2;c.stroke();c.fillStyle='#72828a';c.font='400 26px Inter, sans-serif';c.fillText('Message…',64,h-123);c.fillStyle='#234a5e';c.beginPath();c.arc(w-97,h-134,25,0,Math.PI*2);c.fill();c.strokeStyle='#f2efe6';c.lineWidth=3;c.beginPath();c.moveTo(w-97,h-121);c.lineTo(w-97,h-145);c.moveTo(w-106,h-136);c.lineTo(w-97,h-145);c.lineTo(w-88,h-136);c.stroke();
 }
 const screen=textureFrom((c,w,h)=>paintScreen(c,w,h,0));const screenContext=screen.canvas.getContext('2d')!;
 const phone=new THREE.Group();phone.visible=options.showPhone??true;scene.add(phone);
 const shell=ownM(new THREE.MeshPhysicalMaterial({color:'#18252e',metalness:.82,roughness:.21,clearcoat:1,envMapIntensity:1.5}));
 const frame=new THREE.Mesh(roundedSolid(2.10,4.28,.17,.28),shell);phone.add(frame);
 const screenGeometry=ownG(new THREE.ShapeGeometry(roundShape(1.96,4.11,.23),24));
 // ShapeGeometry's default UVs are unnormalised local XY. Remap the rounded
 // screen to [0,1] so the whole Canvas UI appears instead of clamping its edges.
 const screenPosition=screenGeometry.getAttribute('position'),screenUV=screenGeometry.getAttribute('uv');
 for(let i=0;i<screenPosition.count;i++)screenUV.setXY(i,(screenPosition.getX(i)+.98)/1.96,(screenPosition.getY(i)+2.055)/4.11);
 screenUV.needsUpdate=true;
 const face=new THREE.Mesh(screenGeometry,ownM(new THREE.MeshBasicMaterial({map:screen.texture,toneMapped:false})));face.position.z=.116;phone.add(face);
 const cover=new THREE.Mesh(ownG(new THREE.ShapeGeometry(roundShape(1.96,4.11,.23),24)),ownM(new THREE.MeshPhysicalMaterial({color:'#ffffff',transmission:.98,thickness:.015,roughness:.035,ior:1.46,envMapIntensity:.35})));cover.position.z=.128;phone.add(cover);
 const black=ownM(new THREE.MeshStandardMaterial({color:'#050a0e',metalness:.15,roughness:.28}));
 const island=new THREE.Mesh(roundedSolid(.61,.15,.045,.07),black);island.position.set(0,1.89,.16);phone.add(island);
 const lens=new THREE.Mesh(ownG(new THREE.CylinderGeometry(.042,.042,.025,24)),ownM(new THREE.MeshPhysicalMaterial({color:'#163245',metalness:.45,roughness:.08,clearcoat:1})));lens.rotation.x=Math.PI/2;lens.position.set(.19,1.89,.194);phone.add(lens);
 const button=new THREE.Mesh(roundedSolid(.055,.43,.065,.025),shell);button.position.set(1.073,.75,0);phone.add(button);
 const speaker=new THREE.Mesh(roundedSolid(.48,.028,.022,.014),black);speaker.position.set(0,-1.99,.126);phone.add(speaker);

 const orbit=new THREE.Group();orbit.visible=(options.showOrbit??true)&&(options.showPhone??true);scene.add(orbit);
 const cards:THREE.Group[]=[];
 for(let i=0;i<3;i++){
  const group=new THREE.Group(),body=new THREE.Mesh(roundedSolid(1.15,.61,.075,.12),ownM(new THREE.MeshPhysicalMaterial({color:i===1?'#c5dce7':'#1c303e',metalness:.10,roughness:.25,clearcoat:.8})));group.add(body);
  const ui=textureFrom((c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=i===1?'#19394e':'#eff2e9';c.font='600 47px Inter, sans-serif';c.fillText(['New order','Reply sent','Details saved'][i],42,92);c.font='400 32px Inter, sans-serif';c.globalAlpha=.8;c.fillText(['One conversation','Context included','Ready for follow-up'][i],42,151);},600,240);
  const panel=new THREE.Mesh(ownG(new THREE.PlaneGeometry(1.04,.42)),ownM(new THREE.MeshBasicMaterial({map:ui.texture,transparent:true,toneMapped:false,depthWrite:false})));panel.position.z=.069;group.add(panel);orbit.add(group);cards.push(group);
 }
 const ring=new THREE.Mesh(ownG(new THREE.TorusGeometry(.24,.064,16,72)),glass);orbit.add(ring);
 function projectedBounds(object:THREE.Object3D){
  object.updateWorldMatrix(true,true);camera.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(object);let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(const x of[b.min.x,b.max.x])for(const y of[b.min.y,b.max.y])for(const z of[b.min.z,b.max.z]){const p=new THREE.Vector3(x,y,z).project(camera),px=(p.x+1)*width/2,py=(1-p.y)*height/2;x0=Math.min(x0,px);y0=Math.min(y0,py);x1=Math.max(x1,px);y1=Math.max(y1,py);}
  return{x:x0,y:y0,width:x1-x0,height:y1-y0,right:x1,bottom:y1};
 }
 function fitTitleInSafeRect(){
  if(!titleSafeRect)return;
  let b=projectedBounds(title);const shrink=Math.min(1,titleSafeRect.width/b.width,titleSafeRect.height/b.height)*.995;title.scale.multiplyScalar(shrink);
  // Uniform scaling preserves the font. The given world pose is a starting
  // point; this optional screen-safe fit keeps glass out of labels and faces.
  for(let i=0;i<3;i++){b=projectedBounds(title);const unit=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*(camera.position.z-title.position.z)/height;title.position.x+=(titleSafeRect.x+titleSafeRect.width/2-b.x-b.width/2)*unit;title.position.y-=(titleSafeRect.y+titleSafeRect.height/2-b.y-b.height/2)*unit;}
 }
 function getProjectedBounds(){return{phone:projectedBounds(phone),title:projectedBounds(title),orbit:projectedBounds(orbit),titleSafeRect};}
 function validateLayout(face:ScreenRect={x:90*width/540,y:190*height/960,width:290*width/540,height:360*height/960}){
  const b=getProjectedBounds(),overlap=(r:ScreenRect)=>r.x<face.x+face.width&&r.x+r.width>face.x&&r.y<face.y+face.height&&r.y+r.height>face.y;
  const inFrame=(r:ScreenRect)=>r.x>=0&&r.y>=0&&r.x+r.width<=width&&r.y+r.height<=height;
  const checks={phoneAvoidsFace:!phone.visible||!overlap(b.phone),titleAvoidsFace:!title.visible||!overlap(b.title),orbitAvoidsFace:!orbit.visible||!overlap(b.orbit),phoneInsideFrame:!phone.visible||inFrame(b.phone),titleInsideFrame:!title.visible||inFrame(b.title),titleBelowHeader:!title.visible||b.title.y>=80*height/960};
  return{pass:Object.values(checks).every(Boolean),checks,bounds:b,face};
 }
 let disposed=false,lastTime=0,frames=0,lastMode:'glass'|'phone'|'all'='all';
 function setTransmission(value:number){if(!Number.isFinite(value)||value<0||value>1)throw Error('Transmission must be in [0,1].');glass.transmission=value;glass.needsUpdate=true;}
 function renderAt(seconds:number,{mode='all',transmission}:{mode?:'glass'|'phone'|'all';transmission?:number}={}){
  if(disposed)throw Error('Three scene has been disposed.');if(!Number.isFinite(seconds)||seconds<0)throw Error('Finite non-negative seconds required.');
  const t=seconds;lastTime=t;lastMode=mode;if(transmission!==undefined&&transmission!==glass.transmission)setTransmission(transmission);
  title.visible=mode==='glass'||mode==='all';phone.visible=(options.showPhone??true)&&(mode==='phone'||mode==='all');orbit.visible=(options.showOrbit??true)&&phone.visible;
  title.rotation.set(titlePose.rotateX+.055*Math.sin(t*.7),titlePose.rotateY+.18*Math.sin(t*.49),titlePose.rotateZ+.018*Math.sin(t*.37));title.position.set(titlePose.x,titlePose.y,titlePose.z+.08*Math.sin(t*.62));title.scale.setScalar(fit*titlePose.scale);fitTitleInSafeRect();
  phone.position.set(phonePose.x+.035*Math.sin(t*.57),phonePose.y+.025*Math.sin(t*.86),phonePose.z);phone.rotation.set(phonePose.rotateX+.035*Math.sin(t*.73),phonePose.rotateY+.16*Math.sin(t*.49),phonePose.rotateZ+.022*Math.sin(t*.61));phone.scale.setScalar(phonePose.scale);
  cards.forEach((card,i)=>{const theta=i*Math.PI*2/3+t*.48;card.position.set(phone.position.x+1.24*Math.cos(theta),phone.position.y+.60*Math.sin(theta*.81+i),phone.position.z+1.05*Math.sin(theta));card.rotation.set(.11*Math.sin(theta),-.24*Math.cos(theta),.05*Math.sin(theta));});
  ring.position.set(phone.position.x-1.25,phone.position.y+.72+.07*Math.sin(t),phone.position.z+.3*Math.cos(t*.5));ring.rotation.set(t*.21,t*.36,.3);
  paintScreen(screenContext,screen.canvas.width,screen.canvas.height,t);screen.texture.needsUpdate=true;
  if(createdSourceTexture&&(options.sourceImage instanceof HTMLCanvasElement||options.sourceImage instanceof HTMLVideoElement))createdSourceTexture.needsUpdate=true;
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);renderer.setRenderTarget(null);renderer.clear(true,true,true);renderer.render(scene,camera);
  // Copy in the same JS tick; the returned 2D image remains stable after await
  // even when the browser discards the WebGL default drawing buffer.
  snapshot!.setTransform(1,0,0,1,0,0);snapshot!.clearRect(0,0,width,height);snapshot!.drawImage(webglCanvas,0,0,width,height);frames++;return canvas;
 }
 function dispose(){if(disposed)return;disposed=true;for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const tex of textures)tex.dispose();envTarget.dispose();pmrem.dispose();renderer.dispose();renderer.forceContextLoss();scene.clear();studio.clear();}
 await renderer.compileAsync(scene,camera);renderAt(0);
 return {renderAt,setTransmission,getProjectedBounds,validateLayout,dispose,canvas,webglCanvas,scene,camera,renderer,materials:{glass,shell},meta:{name:'Samuel · isolated 3D material/device proof',width,height,clock:'Caller-owned absolute seconds; no RAF, random phases or accumulated spring state',layout:{phonePose,titlePose,titleSafeRect,configurable:true,protection:'Conservative projected object bounds against an explicit fixture face ROI; not automatic tracking'},font:{name:'Helvetiker Bold',fixtureOnly:true,notPoppinsOrImpact:true,source:'three.js r186 examples/fonts/helvetiker_bold.typeface.json',license:'MAGENTA/MgOpen font permission; preserve fonts/LICENSE'},geometry:{title:'Actual beveled/extruded TextGeometry, .30 depth and .038 bevel',phone:'Parametric rounded extruded chassis; no external GLB',orbit:'Actual 3D groups and depth-tested spatial trajectories'},material:'Actual MeshPhysicalMaterial transmission/thickness/IOR and procedural PMREM reflections',refractionSourceInScene:Boolean(options.backgroundTexture||options.sourceImage),personTracking:false,approvedShopifyIntroTouched:false,capture:'Immediate stable Canvas2D copy of rendered WebGL pixels',scope:'Executable proof, not a finished Samuel edit or proof of person tracking; optional source still/video is a real scene background for glass refraction',get state(){return{time:lastTime,frames,mode:lastMode,transmission:glass.transmission,disposed};}}};
}
