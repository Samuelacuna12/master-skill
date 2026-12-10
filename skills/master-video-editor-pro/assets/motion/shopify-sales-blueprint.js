/** Native Shopify sales notifications, behind Samuel's real foreground matte.
 * Source snapshot from the user's approved editorial opener. Provide an
 * authorized Shopify icon in the host project for this branded blueprint.
 */
export async function createShopifySales(assetMap = {}, options = {}) {
  await Promise.all([
    document.fonts.load('400 24px Inter'),
    document.fonts.load('600 29px Inter'),
  ]);
  const url = value => typeof value === 'string' ? value : value?.url || value?.src || value?.path;
  const officialIconURL = url(assetMap.shopifyApp) || url(assetMap.shopifyBag);
  if (!officialIconURL) throw new Error('Shopify sales needs the official shopifyApp or shopifyBag asset; no final placeholder is permitted.');
  const officialIcon = await new Promise((resolve, reject) => {
    const image = new Image(); image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load the official Shopify icon: ${officialIconURL}`));
    image.src = officialIconURL;
  });
  const isAppIcon = !!url(assetMap.shopifyApp);
  const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
  const phase = (t,a,b) => clamp((t-a)/(b-a));
  const easeOut = p => p<=0?0:p>=1?1:1-2**(-9*p);
  const easeIn = p => p<=0?0:p>=1?1:2**(9*p-9);
  const easeIO = p => p<=0?0:p>=1?1:p<.5?2**(18*p-9)/2:(2-2**(-18*p+9))/2;
  const BASE_W=590, BASE_H=132;
  // Day2 explicitly requests sales at the start. These are illustrative native
  // sale banners, not a report of actual revenue or named customer orders.
  const START=options.start??.55, STEP=options.step??.22;
  const END=options.end??5.45, LIFETIME=options.lifetime??1.72;
  // Authored asymmetry, not a grid. All banners stay below logical y=300;
  // central overlaps are genuinely occluded by root's foreground matte.
  const layout = [
    {x:255,y:370,w:400,h:94,layer:0,angle:-.018},
    {x:1001,y:414,w:400,h:94,layer:0,angle:.017},
    {x:265,y:572,w:590,h:132,layer:2,angle:-.016},
    {x:1070,y:622,w:590,h:132,layer:2,angle:.014},
    {x:166,y:789,w:462,h:104,layer:1,angle:-.021},
    {x:1040,y:860,w:400,h:94,layer:0,angle:.021},
    {x:226,y:968,w:400,h:94,layer:0,angle:-.012},
    {x:997,y:373,w:462,h:104,layer:1,angle:.015},
    {x:181,y:436,w:400,h:94,layer:0,angle:-.017},
    {x:1086,y:770,w:590,h:132,layer:2,angle:.014},
    {x:279,y:692,w:590,h:132,layer:2,angle:-.015},
    {x:1033,y:1014,w:400,h:94,layer:0,angle:.018},
    {x:225,y:879,w:462,h:104,layer:1,angle:-.019},
    {x:1032,y:501,w:462,h:104,layer:1,angle:.016},
  ].map((card,i)=>({
    ...card,id:i,side:card.x<540?-1:1,at:START+i*STEP,
    end:Math.min(END,START+i*STEP+LIFETIME+(card.layer===2?.07:0)),
  }));
  const sorted=[...layout].sort((a,b)=>a.layer-b.layer||a.id-b.id);

  function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
  function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  const label=canvas(BASE_W*2,BASE_H*2), labelCtx=label.getContext('2d');
  labelCtx.scale(2,2);
  // White iOS app square is part of the official icon, not an invented green
  // badge. The bare bag is only a fallback to the other official brand asset.
  const iconX=20,iconY=28,iconSize=64;
  labelCtx.save();rounded(labelCtx,iconX,iconY,iconSize,iconSize,14);labelCtx.clip();
  labelCtx.fillStyle='#fff';labelCtx.fillRect(iconX,iconY,iconSize,iconSize);
  if(isAppIcon)labelCtx.drawImage(officialIcon,iconX,iconY,iconSize,iconSize);
  else {
    const iw=officialIcon.naturalWidth,ih=officialIcon.naturalHeight;
    const s=Math.min(44/iw,50/ih);
    labelCtx.drawImage(officialIcon,iconX+(iconSize-iw*s)/2,iconY+(iconSize-ih*s)/2,iw*s,ih*s);
  }
  labelCtx.restore();
  labelCtx.textBaseline='alphabetic';labelCtx.textAlign='left';
  labelCtx.font='600 29px Inter';labelCtx.fillStyle='#101112';labelCtx.fillText('Shopify',101,47);
  labelCtx.font='400 23px Inter';labelCtx.fillStyle='#7e827e';labelCtx.textAlign='right';labelCtx.fillText('ahora',BASE_W-24,45);
  labelCtx.textAlign='left';labelCtx.font='400 24px Inter';labelCtx.fillStyle='#171a17';labelCtx.fillText('Tienes un nuevo pedido',101,88);

  // Only two scratch canvases, reused. Frost samples the current photographic
  // frame before any notification is added; glass cannot recursively accumulate.
  const photographicBase=canvas(540,960), photographicCtx=photographicBase.getContext('2d');
  const pane=canvas(BASE_W*2,BASE_H*2), paneCtx=pane.getContext('2d');
  function position(card,t) {
    const age=t-card.at,p=easeOut(phase(t,card.at,card.at+.28));
    const exit=easeIn(phase(t,card.end-.235,card.end));
    const flow=17*clamp(age,0,1.2);
    return {
      x:card.x+card.side*(150*(1-p)+(card.w+430)*exit),
      y:Math.max(card.h/2+307,card.y-42*(1-p)+flow-24*exit),
      rotation:clamp(card.angle+card.side*.006*(1-p),-Math.PI/120,Math.PI/120),
      sx:1-.015*(1-p),sy:1,
      skew:card.side*.006*(1-p),
      exit,
    };
  }
  function composeGlass(card,p) {
    paneCtx.setTransform(1,0,0,1,0,0);paneCtx.clearRect(0,0,pane.width,pane.height);
    paneCtx.save();paneCtx.scale(2,2);rounded(paneCtx,0,0,BASE_W,BASE_H,31);paneCtx.clip();
    paneCtx.fillStyle='#e8e9e5';paneCtx.fillRect(0,0,BASE_W,BASE_H);
    const x=(p.x-card.w/2)/2,y=(p.y-card.h/2)/2,w=card.w/2,h=card.h/2;
    // Crop at screen edges rather than allowing transparent/black filter rims.
    const sx=clamp(x,0,photographicBase.width-1),sy=clamp(y,0,photographicBase.height-1);
    const sw=clamp(w,1,photographicBase.width-sx),sh=clamp(h,1,photographicBase.height-sy);
    paneCtx.filter='blur(11px) saturate(.42)';
    paneCtx.drawImage(photographicBase,sx,sy,sw,sh,-17,-17,BASE_W+34,BASE_H+34);
    paneCtx.filter='none';
    const frost=paneCtx.createLinearGradient(0,0,0,BASE_H);
    frost.addColorStop(0,'rgba(251,251,247,.90)');frost.addColorStop(1,'rgba(245,246,241,.84)');
    paneCtx.fillStyle=frost;paneCtx.fillRect(0,0,BASE_W,BASE_H);
    paneCtx.drawImage(label,0,0,BASE_W,BASE_H);
    paneCtx.strokeStyle='rgba(255,255,255,.72)';paneCtx.lineWidth=1.1;rounded(paneCtx,.6,.6,BASE_W-1.2,BASE_H-1.2,30.5);paneCtx.stroke();
    paneCtx.restore();
  }
  function behind(ctx,seconds,W=1080,H=1920) {
    const t=Number(seconds);if(!Number.isFinite(t)||t<START||t>=END)return;
    // Reserve top0–300px for the fully legible foreground02/100 counter.
    photographicCtx.setTransform(1,0,0,1,0,0);photographicCtx.clearRect(0,0,540,960);
    photographicCtx.drawImage(ctx.canvas,0,0,540,960);
    ctx.save();ctx.scale(W/1080,H/1920);ctx.beginPath();ctx.rect(0,300,1080,1050);ctx.clip();
    for(const card of sorted) {
      if(t<card.at||t>=card.end)continue;
      const p=position(card,t);composeGlass(card,p);
      const before=position(card,t-1/120),after=position(card,t+1/120);
      const pixelsPerSecond=Math.hypot(after.x-before.x,after.y-before.y)*60;
      const motionBlur=clamp((pixelsPerSecond-160)/650,0,3.3);
      const depthBlur=[3.1,1.0,0][card.layer];
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.transform(p.sx,0,p.skew,p.sy,0,0);
      ctx.shadowColor=card.layer===2?'rgba(0,0,0,.25)':'rgba(0,0,0,.14)';ctx.shadowBlur=card.layer===2?19:11;ctx.shadowOffsetY=card.layer===2?8:4;
      ctx.filter=`blur(${(depthBlur+motionBlur).toFixed(2)}px)`;
      ctx.drawImage(pane,-card.w/2,-card.h/2,card.w,card.h);
      ctx.restore();
    }
    ctx.restore();
  }
  return {
    behind,
    iconReady:true,
    usedAssetKeys:[isAppIcon?'shopifyApp':'shopifyBag'],
    timing:{start:START,end:END,step:STEP,lifetime:LIFETIME},
    // Useful to verify density without rendering or exposing made-up sales data.
    visibleCount:t=>layout.filter(card=>t>=card.at&&t<card.end).length,
  };
}
