import {drawPanel, spring, expoIn, clamp} from './motion-kit.js';

type Line = {text:string;weight?:300|400|700;size?:number;color?:string};
type LabelOptions = {x:number;y:number;size?:number;weight?:number;color?:string;align?:CanvasTextAlign;maxWidth?:number};
const FAMILY='"Helvetica Neue",Helvetica,Arial,sans-serif';
const WHITE='#f4f2ed';
const ease=(u:number)=>1-Math.pow(1-clamp(u),3);

/** Editorial optical type. The approved caption family also carries these titles. */
export function createPremiumType() {
  const cache=new Map<string,HTMLCanvasElement>();
  const measure=document.createElement('canvas').getContext('2d')!;
  function font(c:CanvasRenderingContext2D,size:number,weight=300) {
    c.font=`${weight} ${size}px ${FAMILY}`;
    c.fontKerning='normal';
    if('letterSpacing' in c)(c as any).letterSpacing=`${(-.035*size).toFixed(3)}px`;
  }
  function label(c:CanvasRenderingContext2D,text:string,options:LabelOptions) {
    const {x,y,weight=300,color=WHITE,align='left',maxWidth=840}=options;
    let size=options.size??64;
    c.save();font(c,size,weight);
    const natural=c.measureText(text).width;
    if(natural>maxWidth){size*=maxWidth/natural;font(c,size,weight);}
    c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';
    c.fillText(text,x,y);c.restore();
  }
  function surface(lines:Line[],options:any={}) {
    const settings={size:76,padding:24,lineHeight:1.04,color:WHITE,align:'left',...options};
    const key=JSON.stringify({lines,settings});if(cache.has(key))return cache.get(key)!;
    const metrics=lines.map(line=>{
      const size=line.size??settings.size; font(measure,size,line.weight??300);
      const m=measure.measureText(line.text);
      return {line,size,width:m.width,ascent:m.actualBoundingBoxAscent||size*.75,descent:m.actualBoundingBoxDescent||size*.2};
    });
    const width=Math.ceil(Math.max(...metrics.map(m=>m.width))+settings.padding*2);
    const height=Math.ceil(metrics.reduce((sum,m)=>sum+Math.max(m.size*settings.lineHeight,m.ascent+m.descent+8),0)+settings.padding*2);
    const el=document.createElement('canvas');el.width=width;el.height=height;const c=el.getContext('2d')!;
    let top=settings.padding;
    for(const m of metrics){
      font(c,m.size,m.line.weight??300);c.fillStyle=m.line.color??settings.color;c.textBaseline='alphabetic';
      const x=settings.align==='center'?(width-m.width)/2:settings.padding;
      c.fillText(m.line.text,x,top+m.ascent);
      top+=Math.max(m.size*settings.lineHeight,m.ascent+m.descent+8);
    }
    cache.set(key,el);while(cache.size>70)cache.delete(cache.keys().next().value!);
    return el;
  }
  function title(c:CanvasRenderingContext2D,t:number,options:any) {
    const {at,end,lines,x=540,y=330,width=820,height=190,align='center'}=options;
    if(t<at||t>=end)return;
    const age=t-at,exit=expoIn(clamp((t-(end-7/30))/(7/30)));
    const enter=Math.min(1,spring(age,{stiffness:180,damping:28}));
    const image=surface(lines,{size:options.size??76,padding:24,align});
    const fit=Math.min(width/image.width,height/image.height,1);
    const w=image.width*fit,h=image.height*fit;
    drawPanel(c,image,{x:align==='left'?x+w/2:x,y:y+h/2+24*(1-enter)-45*exit,w,h,
      scale:.94+.06*enter,rotateY:8*(1-ease(age/.42))-5*exit,rotateX:-4*(1-enter),rotateZ:0,
      opacity:ease(age/.16)*(1-exit),blur:Math.max(0,3.3*(1-ease(age/.25)))+4*exit,meshX:5,meshY:2});
  }
  return {label,surface,title,family:FAMILY,palette:{white:WHITE,blue:'#2c81ec',ink:'#14191f'}};
}
