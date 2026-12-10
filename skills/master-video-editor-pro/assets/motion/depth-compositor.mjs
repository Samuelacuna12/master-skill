/** Samuel motion adapters: output-frame clock, real person alpha, explicit depth passes. */
export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const smooth = v => { const u = clamp(v); return u*u*u*(u*(u*6-15)+10); };

export function cueState({frame, fps = 30, startFrame, durationFrames, protectedIntroEndFrame}) {
  if (![frame, fps, startFrame, durationFrames, protectedIntroEndFrame].every(Number.isFinite))
    throw new Error('Explicit output clock, cue and protectedIntroEndFrame required');
  if (fps <= 0 || durationFrames <= 0 || startFrame < protectedIntroEndFrame)
    throw new Error('Cue must start after this project’s protected intro');
  const u = (frame-startFrame)/durationFrames;
  return {active: u >= 0 && u <= 1 && frame >= protectedIntroEndFrame, u: clamp(u), seconds: (frame-startFrame)/fps};
}

/** Camera at +z looking toward origin. Split the orbit at the subject's local z plane. */
export function orbitObjects({frame, fps = 30, startFrame, durationFrames,
  protectedIntroEndFrame, count = 5, center = {x:540,y:1040},
  radiusX = 400, radiusZ = 280, radiusY = 130, cameraDistance = 1200,
  phase = 0, turns = 1, subjectPlaneZ = 0, staggerFrames = 4}) {
  const cue = cueState({frame,fps,startFrame,durationFrames,protectedIntroEndFrame});
  if (!cue.active) return [];
  if (!(Number.isInteger(count) && count > 0 && cameraDistance > radiusZ+Math.abs(subjectPlaneZ)))
    throw new Error('Invalid orbit geometry');
  return Array.from({length:count}, (_,i) => {
    const local = (frame-startFrame-i*staggerFrames)/durationFrames;
    const angle = phase + i*Math.PI*2/count + turns*Math.PI*2*smooth(cue.u);
    const x3 = Math.cos(angle)*radiusX, z = subjectPlaneZ+Math.sin(angle)*radiusZ;
    const y3 = Math.sin(angle)*radiusY; // Tilted ellipse: front arc stays below face.
    const perspective = cameraDistance/(cameraDistance-z);
    // Draw-on and exit are scale gestures; no autonomous random/time state.
    const enter = smooth(local/.1), leave = smooth((1-cue.u)/.12);
    return {id:i, x:center.x+x3*perspective, y:center.y+y3*perspective,
      z, scale:perspective*enter*leave, rotation:Math.sin(angle)*.16,
      pass:z > subjectPlaneZ ? 'front':'back', active:local>=0,
      angle, perspective};
  });
}

/** Object crosses from rear to front using actual perspective, not merely opacity. */
export function traverseScene(options) {
  const {width = 1080,height = 1920,cameraDistance = 1500} = options;
  const cue = cueState(options);
  if (!cue.active) return {active:false};
  const p=smooth(cue.u), z=-500+1000*p, perspective=cameraDistance/(cameraDistance-z);
  return {active:true, x:width*(-.22+1.44*p), y:height*(.62-.18*Math.sin(Math.PI*p)),
    z, scale:perspective, rotation:(-.15+.3*p), pass:z>0?'front':'back',
    blurPx:Math.min(7,Math.abs(6*p*(1-p))*3), u:cue.u};
}

/** Pop out of an authored inner frame. The compositor must leave this layer unclipped. */
export function breakFrame(options) {
  const {width=1080,height=1920} = options;
  const cue=cueState(options);
  if(!cue.active) return {active:false};
  const enter=smooth(cue.u/.38),exit=smooth((cue.u-.72)/.28);
  return {active:true,x:width*(.5+.16*enter),y:height*(.52-.19*enter),
    scale:.7+.48*enter-.12*exit,rotationY:-.24+.48*enter,
    innerFrame:{x:width*.12,y:height*.30,width:width*.76,height:height*.42},
    pass:'front',clipSubject:true,clipObject:false,u:cue.u};
}

/** Render order is source → back objects → same-frame person → front objects → essentials.
 * supply an RGBA person bitmap already built from the ACTUAL alpha channel (not mask luminance).
 * `matrix` must also be applied when generating the foreground bitmap's full-frame placement.
 */
export function composeDepth(ctx,{source,foreground,sourceFrame,matteFrame,
  foregroundFrame,width,height,back,front,essentials,matrix={a:1,b:0,c:0,d:1,e:0,f:0}}){
  if(sourceFrame!==matteFrame||sourceFrame!==foregroundFrame)
    throw new Error('Source, alpha and person foreground must share a source frame');
  if(!source||!foreground) throw new Error('Source and real person foreground are required');
  const draw=(image)=>{ctx.save();const m=matrix;ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);
    ctx.drawImage(image,0,0,width,height);ctx.restore();};
  ctx.clearRect(0,0,width,height); draw(source);
  back?.(ctx); draw(foreground); front?.(ctx); essentials?.(ctx);
}

/** Full-frame camera transform in pixel coordinates; use identically on source and foreground. */
export function cameraMatrix({scale,tx,ty}) {
  if(![scale,tx,ty].every(Number.isFinite)||scale<1) throw new Error('Invalid covered camera');
  return {a:scale,b:0,c:0,d:scale,e:tx,f:ty};
}

export function overlaps(a,b){return a.x<b.x+b.width && a.x+a.width>b.x && a.y<b.y+b.height && a.y+a.height>b.y;}
