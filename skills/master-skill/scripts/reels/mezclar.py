"""mezclar.py <slug> <video.mp4>: pone los efectos de sonidos.json bajo la voz; el pico de cada efecto cae en su palabra."""
import json,re,subprocess,sys
from pathlib import Path
import numpy as np
H=Path(__file__).parent; SFX={p.stem:p for p in (H/'sfx').glob('*.mp3')}
DB={'golpe':-7,'golpe-grave':-7,'golpe-cine':-7,'notificacion':-9,'subida':-16,'escribir':-15,'viaje':-14,'brillo':-15,'campana':-13}  # el resto: -12
norm=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
def tiempos(slug):
    R=H.parent/slug; w=json.loads((R/'words.json').read_text()); ws=w['words']; sc=w['scenes']; out=[]; malos=[]
    for c in json.loads((R/'sonidos.json').read_text()):
        i=next((k for k,s in enumerate(sc) if s['id']==c.get('escena')),None)
        if i is None or c.get('sonido') not in SFX: malos.append(f'{c}: escena o sonido que no existe'); continue
        a=sc[i]['firstWord']; b=sc[i+1]['firstWord'] if i+1<len(sc) else len(ws)
        m=[x for x in ws[a:b] if norm(x['w'])==norm(c.get('palabra',''))]; n=c.get('nth',1)
        if len(m)<n: malos.append(f'{c}: esa palabra no se dice en la escena'); continue
        out.append((max(0,m[n-1]['t']+c.get('ajuste',0)),c['sonido'],c.get('fuerza',1)))
    return sorted(out),malos,w['duration']
SR=48000
def lee(p):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(p),'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(np.float64)
if __name__=='__main__':
    slug,mp4=sys.argv[1:3]; cs,malos,dur=tiempos(slug); N=int(dur*SR); v=lee(mp4)[:N]; v=np.pad(v,((0,N-len(v)),(0,0))); fx=np.zeros((N,2)); B={}
    for t,s,g in cs:
        if s not in B: B[s]=lee(SFX[s])
        x=B[s]; m=np.abs(x).max(); p=int(np.abs(x).max(1).argmax()); x=x/m*10**(DB.get(s,-12)/20)*max(.3,min(1.3,g)); i=int(t*SR)-p
        if i<0: x=x[-i:]; i=0
        x=x[:N-i]; fx[i:i+len(x)]+=x
    k=int(.12*SR); e=np.convolve(np.abs(v).max(1),np.ones(k)/k,'same'); fx*=(1-.4*np.clip(e/.12,0,1))[:,None]  # baja hasta 4 dB cuando habla
    fin=int(.03*SR); fx[-fin:]*=np.linspace(1,0,fin)[:,None]; y=(v+fx)*1.3; y=np.where(np.abs(y)>.85,np.sign(y)*(.85+.1*np.tanh((np.abs(y)-.85)/.1)),y)
    o=mp4.replace('.mp4','_con_sonido.mp4')
    subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-i',mp4,'-f','f32le','-ar',str(SR),'-ac','2','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart',o],input=y.astype(np.float32).tobytes(),check=True)
    print(f'SONIDO {len(cs)} efectos, pico {np.abs(y).max():.2f}, descartados {len(malos)}: {o}')
