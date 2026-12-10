/** DIA3 optical motion primitives. Absolute seconds; no autonomous animation.
 * Angles are DEGREES, z is positive toward the camera. Canvas2D projects a real
 * 3D plane, then tessellates its homography: this is not CSS-style skew alone.
 * Sources are regular Canvas/Image/Video frames; prepare fonts before surfaces.
 */
export const PALETTE = Object.freeze({bone:'#f3efdf',ink:'#14251c',sage:'#c7eab8',paper:'#f5f7f0',muted:'#718174',line:'#d8e1d1',amber:'#eac283'});
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,p)=>a+(b-a)*p;
export const phase=(t,a,b)=>clamp((t-a)/Math.max(.00001,b-a));
export function expo(p){p=clamp(p);return p===0||p===1?p:p<.5?2**(20*p-10)/2:(2-2**(-20*p+10))/2;}
export function expoOut(p){p=clamp(p);return p===0||p===1?p:1-2**(-10*p);}
export function expoIn(p){p=clamp(p);return p===0||p===1?p:2**(10*p-10);}
/** Analytic damped oscillator. No frame integration or mutable accumulated state. */
export function spring(seconds,{mass=1,stiffness=185,damping=25}={}){
 if(seconds<=0)return 0;
 const w=Math.sqrt(stiffness/mass),a=damping/(2*mass),d=w*w-a*a;
 if(Math.abs(d)<1e-6)return 1-Math.exp(-a*seconds)*(1+a*seconds);
 if(d>0){const b=Math.sqrt(d);return 1-Math.exp(-a*seconds)*(Math.cos(b*seconds)+a/b*Math.sin(b*seconds));}
 const b=Math.sqrt(-d),r1=-a+b,r2=-a-b;return 1+(r2*Math.exp(r1*seconds)-r1*Math.exp(r2*seconds))/(r1-r2);
}
export function velocityBlur(pose,t,{shutter=.35,fps=30,max=8}={}){
 const dt=1/240,a=pose(t-dt),b=pose(t+dt);
 const v=Math.hypot((b.x??0)-(a.x??0),(b.y??0)-(a.y??0),((b.z??0)-(a.z??0))*.25)/(2*dt);
 return clamp(v*shutter/fps*.18,0,max);
}
const rad=d=>d*Math.PI/180;
function rotation(x,y,z,rx,ry,rz){
 let c=Math.cos(rx),s=Math.sin(rx),q=y*c-z*s;z=y*s+z*c;y=q;
 c=Math.cos(ry);s=Math.sin(ry);q=x*c+z*s;z=-x*s+z*c;x=q;
 c=Math.cos(rz);s=Math.sin(rz);return{x:x*c-y*s,y:x*s+y*c,z};
}
/** Project a position on a planar surface; perspective pivot is its own centre. */
export function projectPoint(u,v,{x=540,y=1450,w=900,h=450,z=0,rotateX=0,rotateY=0,rotateZ=0,perspective=1800,scale=1}={}){
 const p=rotation((u-.5)*w*scale,(v-.5)*h*scale,0,rad(rotateX),rad(rotateY),rad(rotateZ));
 const k=perspective/Math.max(perspective*.12,perspective-z-p.z);
 return{x:x+p.x*k,y:y+p.y*k,z:z+p.z};
}
function expandedTriangle(p,amount){
 if(amount<=0)return p;
 // Offset EDGES, not vertices away from the centroid. Centroid expansion barely
 // covers the narrow edge of thin mesh triangles and leaves anti-aliased cracks.
 const area=(p[1].x-p[0].x)*(p[2].y-p[0].y)-(p[1].y-p[0].y)*(p[2].x-p[0].x),sign=area>=0?1:-1;
 const edges=p.map((a,i)=>{const b=p[(i+1)%3],dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy)||1,nx=sign*dy/n,ny=-sign*dx/n;return{nx,ny,c:nx*a.x+ny*a.y+amount};});
 return p.map((q,i)=>{const a=edges[(i+2)%3],b=edges[i],den=a.nx*b.ny-a.ny*b.nx;if(Math.abs(den)<1e-8)return q;return{x:(a.c*b.ny-a.ny*b.c)/den,y:(a.nx*b.c-a.c*b.nx)/den};});
}
const projectionLayers=new WeakMap();
function projectionLayer(ctx,width,height){
 let item=projectionLayers.get(ctx);
 if(!item){const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;item={canvas,c:canvas.getContext('2d')};projectionLayers.set(ctx,item);}
 // Grow-only scratch storage: no per-triangle canvas allocation or texture pool.
 if(item.canvas.width<width)item.canvas.width=Math.ceil(width/64)*64;
 if(item.canvas.height<height)item.canvas.height=Math.ceil(height/64)*64;
 const c=item.c;c.setTransform(1,0,0,1,0,0);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;c.clearRect(0,0,item.canvas.width,item.canvas.height);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';return item;
}
function triangle(c,img,src,dst,overlap){
 const [s0,s1,s2]=src,[d0,d1,d2]=dst;
 const ux=s1.x-s0.x,uy=s1.y-s0.y,vx=s2.x-s0.x,vy=s2.y-s0.y,den=ux*vy-vx*uy;
 if(Math.abs(den)<1e-8)return;
 const dx1=d1.x-d0.x,dy1=d1.y-d0.y,dx2=d2.x-d0.x,dy2=d2.y-d0.y;
 const a=(dx1*vy-dx2*uy)/den,b=(dy1*vy-dy2*uy)/den,c1=(dx2*ux-dx1*vx)/den,d=(dy2*ux-dy1*vx)/den;
 const q=expandedTriangle(dst,overlap);
 c.save();c.beginPath();c.moveTo(q[0].x,q[0].y);c.lineTo(q[1].x,q[1].y);c.lineTo(q[2].x,q[2].y);c.closePath();c.clip();
 c.transform(a,b,c1,d,d0.x-a*s0.x-c1*s0.y,d0.y-b*s0.x-d*s0.y);c.drawImage(img,0,0);c.restore();
}
/** A planar quad, tessellated for perspective-correct texture coordinates.
 * Default mesh6x2 is smooth for optical title moves. Use meshX10/meshY4 for UI
 * yaw>25deg. Internal clips overlap by at least1.1px; blur is applied ONCE to
 * the complete isolated plane, never independently to the mesh triangles.
 */
export function drawPanel(ctx,source,options={}){
 if(!source)return null;
 const sw=source.naturalWidth||source.videoWidth||source.width,sh=source.naturalHeight||source.videoHeight||source.height;
 if(!sw||!sh)return null;
 const o={x:540,y:1450,w:sw,h:sh,z:0,rotateX:0,rotateY:0,rotateZ:0,perspective:1800,scale:1,meshX:6,meshY:2,overlap:.35,blur:0,opacity:1,...options};
 const cols=clamp(Math.round(o.meshX),1,16),rows=clamp(Math.round(o.meshY),1,10);
 const corners=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>projectPoint(u,v,o));
 // Pure translation/scale has no perspective distortion and needs one draw.
 ctx.save();ctx.globalAlpha*=clamp(o.opacity);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 if(o.blur>.05)ctx.filter=`blur(${clamp(o.blur,0,12).toFixed(2)}px)`;
 if(Math.abs(o.rotateX)+Math.abs(o.rotateY)<.001){
  const k=o.perspective/Math.max(o.perspective*.12,o.perspective-o.z),w=o.w*o.scale*k,h=o.h*o.scale*k;
  ctx.translate(o.x,o.y);ctx.rotate(rad(o.rotateZ));ctx.drawImage(source,-w/2,-h/2,w,h);
 }else{
  const padding=3,minX=Math.floor(Math.min(...corners.map(p=>p.x)))-padding,minY=Math.floor(Math.min(...corners.map(p=>p.y)))-padding;
  const width=Math.ceil(Math.max(...corners.map(p=>p.x)))-minX+padding,height=Math.ceil(Math.max(...corners.map(p=>p.y)))-minY+padding;
  const layer=projectionLayer(ctx,width,height),g=layer.c;
  g.save();g.translate(-minX,-minY);
  // The outer silhouette stays exact even though internal triangle clips overlap.
  g.beginPath();corners.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.clip();
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const uv=[[i/cols,j/rows],[(i+1)/cols,j/rows],[(i+1)/cols,(j+1)/rows],[i/cols,(j+1)/rows]];
   const src=uv.map(([u,v])=>({x:u*sw,y:v*sh})),dst=uv.map(([u,v])=>projectPoint(u,v,o));
   triangle(g,source,[src[0],src[1],src[2]],[dst[0],dst[1],dst[2]],Math.max(1.1,o.overlap));
   triangle(g,source,[src[0],src[2],src[3]],[dst[0],dst[2],dst[3]],Math.max(1.1,o.overlap));
  }
  g.restore();
  ctx.drawImage(layer.canvas,0,0,width,height,minX,minY,width,height);
 }
 ctx.restore();return corners;
}

export function createMotionKit({W=1080,H=1920,fps=30,palette={}}={}){
 const C={...PALETTE,...palette},cache=new Map();
 function surface(width,height,paint,{key,ratio=1}={}){
  if(key&&cache.has(key))return cache.get(key);
  const canvas=document.createElement('canvas');canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio);
  const c=canvas.getContext('2d');c.scale(ratio,ratio);paint(c,width,height);
  if(key)cache.set(key,canvas);return canvas;
 }
 function textSurface(text,{size=92,weight=800,family='Poppins',color=C.bone,padding=14}={}){
  const key=`type|${text}|${size}|${weight}|${family}|${color}|${padding}`;
  if(cache.has(key))return cache.get(key);
  const m=document.createElement('canvas').getContext('2d');m.font=`${weight} ${size}px ${family}`;
  return surface(Math.ceil(m.measureText(text).width+padding*2),Math.ceil(size*1.42+padding*2),(c)=>{
   c.font=`${weight} ${size}px ${family}`;c.textBaseline='alphabetic';c.fillStyle=color;c.fillText(text,padding,padding+size*1.08);
  },{key});
 }
 /** Shared object travels between semantic UI states. No crossfade slideshow.
  * Object dimensions, camera distance and orientation carry through the handoff.
  */
 function handoff(t,{at=0,duration=.65,from={},to={},arc=0}={}){
  const pose=time=>{const p=expo(phase(time,at,at+duration)),q={};
   for(const k of ['x','y','w','h','z','rotateX','rotateY','rotateZ','scale']){
    const defaults={x:W/2,y:H*.75,w:900,h:460,z:0,rotateX:0,rotateY:0,rotateZ:0,scale:1};
    q[k]=mix(from[k]??defaults[k],to[k]??from[k]??defaults[k],p);
   }
   q.y-=arc*Math.sin(Math.PI*p);return q;
  };
  return{...pose(t),blur:velocityBlur(pose,t,{fps}),progress:expo(phase(t,at,at+duration))};
 }
 /** Optical entrance and authored exit, evaluated analytically at arbitrary t. */
 function pose(t,{at=0,end=Infinity,x=W/2,y=H*.75,w=900,h=450,delay=0,fromX=120,fromY=170,fromZ=-480,fromYaw=-24,fromPitch=10,exitX=-120,exitY=-180,exitZ=-400,enterDuration=.72,exitDuration=.38}={}){
  const fn=time=>{
   const a=clamp(spring(Math.max(0,time-at-delay)*.72/Math.max(.05,enterDuration)),0,1.035),b=Number.isFinite(end)?expoIn(phase(time,end-exitDuration,end)):0;
   return{x:x+fromX*(1-a)+exitX*b,y:y+fromY*(1-a)+exitY*b,w,h,z:fromZ*(1-a)+exitZ*b,rotateY:fromYaw*(1-a)-13*b,rotateX:fromPitch*(1-a)+7*b,rotateZ:-2*(1-a)-2*b,scale:1-.04*(1-a)-.08*b};
  };
  if(t<at+delay||t>=end)return null;
  return{...fn(t),blur:velocityBlur(fn,t,{fps,max:7}),visible:true};
 }
 /** Each word is its own planar type surface. Top-safe default; face is clipped
  * out by limiting the title layer to maxY305, configurable per actual shot.
  * Lines: strings OR {text,size,weight}; `emphasis` word list uses weight800.
  */
 function title(ctx,t,{at=0,end=4,text='',lines,emphasis=[],size=88,weight=800,family='Poppins',x=W/2,y=118,width=970,lineHeight=1.14,stagger=4/fps,maxY=305,color=C.bone,kicker='',kickerY=67}={}){
  if(t<at||t>=end)return;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,maxY);ctx.clip();
  if(kicker){const p=expoOut(phase(t,at,at+.32));ctx.font='500 27px Inter';ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(kicker,x,kickerY-34*(1-p));}
  const specs=(lines??[text]).map(l=>typeof l==='string'?{text:l,size,weight,family}:({size,weight,family,...l}));
  let wordIndex=0,top=y;
  for(const spec of specs){
   let fontSize=spec.size;const words=String(spec.text).trim().split(/\s+/).filter(Boolean);
   const measure=document.createElement('canvas').getContext('2d');
   const widths=words.map(s=>{const wt=emphasis.includes(s)?800:spec.weight;measure.font=`${wt} ${fontSize}px ${spec.family}`;return measure.measureText(s).width;});
   measure.font=`${spec.weight} ${fontSize}px ${spec.family}`;const gap=measure.measureText(' ').width;
   const fit=Math.min(1,width/Math.max(1,widths.reduce((a,b)=>a+b,0)+gap*Math.max(0,words.length-1)));
   const total=(widths.reduce((a,b)=>a+b,0)+gap*Math.max(0,words.length-1))*fit;let left=x-total/2;
   words.forEach((word,index)=>{
    const ww=widths[index]*fit,delay=wordIndex++*stagger;
    const glyph=textSurface(word,{size:fontSize,weight:emphasis.includes(word)?800:spec.weight,family:spec.family,color,padding:12});
    const pad=12*fit,gW=glyph.width*fit,gH=glyph.height*fit;
    const p=pose(t,{at,end,delay,x:left+ww/2,y:top+gH/2,w:gW,h:gH,fromX:64,fromY:68,fromZ:-220,fromYaw:-34,fromPitch:14,exitX:-46,exitY:-240,exitZ:-240,exitDuration:.36});
    if(p)drawPanel(ctx,glyph,{...p,x:p.x+pad*.0,meshX:6,meshY:2,overlap:.16});
    left+=ww+gap*fit;
   });top+=fontSize*fit*lineHeight;
  }
  ctx.restore();
 }
 /** 02→03 by a rolling last digit; /100 never changes or rolls. Top foreground. */
 function odometer(ctx,t,{at=0,end=3,from=2,to=3,target=100,x=W/2,baseline=246,size=154,rollAt=at+.16,rollDuration=.76,kicker='CONSTRUYENDO UN ECOMMERCE',maxY=305}={}){
  if(t<at||t>=end)return;
  const a=String(from).padStart(2,'0'),b=String(to).padStart(2,'0'),digits=b.length;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,maxY);ctx.clip();ctx.textBaseline='alphabetic';ctx.textAlign='center';
  ctx.font=`800 ${size}px Poppins`;const slot=Math.max(...'0123456789'.split('').map(d=>ctx.measureText(d).width));
  ctx.font=`400 ${size}px Poppins`;const label=ctx.measureText('DÍA').width,den=ctx.measureText('/'+target).width;
  const total=label+28+digits*slot+9+den,fit=Math.min(1,(W-88)/total),left=x-total*fit/2;
  const leave=expoIn(phase(t,end-.38,end)),dy=-380*leave;
  ctx.translate(0,dy);ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=8;ctx.shadowOffsetY=3;
  if(kicker){const en=expoOut(phase(t,at+.18,at+.52));ctx.font='500 27px Inter';ctx.fillStyle=C.bone;ctx.fillText(kicker,x,65-30*(1-en));}
  const labelX=left+label*fit/2,numberX=left+(label+28)*fit;
  const labelPose=pose(t,{at,end:Infinity,x:labelX,y:baseline-size*.36,w:label*fit,h:size*fit,fromX:-90,fromY:73,fromYaw:-45,fromPitch:10,fromZ:-240});
  if(labelPose){ctx.save();ctx.translate(labelPose.x,labelPose.y);ctx.rotate(rad(labelPose.rotateZ));ctx.scale(fit*Math.cos(rad(labelPose.rotateY)),fit);ctx.font=`400 ${size}px Poppins`;ctx.fillStyle=C.bone;ctx.filter=labelPose.blur>.05?`blur(${labelPose.blur}px)`:'none';ctx.fillText('DÍA',0,size*.36);ctx.restore();}
  for(let i=0;i<digits;i++){
   const cx=numberX+(i+.5)*slot*fit,base=baseline;ctx.save();ctx.translate(cx,base);ctx.scale(fit,fit);
   ctx.fillStyle=C.bone;ctx.font=`800 ${size}px Poppins`;
   if(a[i]===b[i])ctx.fillText(b[i],0,0);
   else{
    const rAt=rollAt+i*3/fps,p=expo(phase(t,rAt,rAt+rollDuration)),stride=size*1.20;
    const blur=velocityBlur(time=>({x:0,y:stride*expo(phase(time,rAt,rAt+rollDuration))}),t,{fps,max:7});
    ctx.beginPath();ctx.rect(-slot*.58,-size*1.02,slot*1.16,size*1.15);ctx.clip();if(blur>.05)ctx.filter=`blur(${blur.toFixed(2)}px)`;
    ctx.fillText(a[i]??'0',0,-stride*p);ctx.fillText(b[i],0,stride*(1-p));
   }ctx.restore();
  }
  ctx.font=`400 ${size*fit}px Poppins`;ctx.fillStyle=C.bone;ctx.fillText('/'+target,left+(label+28+digits*slot+9+den/2)*fit,baseline);
  ctx.restore();
 }
 /** A transient path whose head/ tail are separately revealed. No permanent
  * decorative bars. Use native UI connections, routes or selected relationships.
  */
 function sweep(ctx,t,{at=0,duration=.8,hold=.28,erase=.5,points=[{x:80,y:1400},{x:300,y:1150},{x:760,y:1200},{x:1000,y:1460}],width=4,color=C.sage,dot=0}={}){
  const head=expo(phase(t,at,at+duration)),tail=expo(phase(t,at+duration+hold,at+duration+hold+erase));
  if(head<=tail||head<=0)return;
  const point=p=>{const q=1-p,[a,b,c,d]=points;return{x:q*q*q*a.x+3*q*q*p*b.x+3*q*p*p*c.x+p*p*p*d.x,y:q*q*q*a.y+3*q*q*p*b.y+3*q*p*p*c.y+p*p*p*d.y};};
  ctx.save();ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineCap='round';ctx.beginPath();
  const n=72;for(let i=0;i<=n;i++){const p=mix(tail,head,i/n),v=point(p);if(i===0)ctx.moveTo(v.x,v.y);else ctx.lineTo(v.x,v.y);}ctx.stroke();
  if(dot){const p=point(head);ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,dot,0,Math.PI*2);ctx.fill();}ctx.restore();
 }
 return {W,H,fps,C,surface,textSurface,drawPanel,projectPoint,pose,handoff,title,odometer,sweep,spring,expo,expoIn,expoOut,phase,mix,clamp,velocityBlur,clearCache:()=>cache.clear()};
}
