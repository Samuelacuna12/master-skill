"""Control de calidad. control.py codigo <slug> | control.py imagen <slug> (cuadros cada 0.25 s en stills/)"""
import json,re,subprocess,sys
from pathlib import Path
FV=Path(__file__).resolve().parents[2]; modo,slug=sys.argv[1:3]; R=FV/'reels'/slug; S=R/'scenes'; fallas=[]
dur=json.loads((R/'words.json').read_text())['duration']
if modo=='codigo':
    node=FV.parents[1]/'.keyframes/bin/node'
    t=subprocess.run([str(node),str(FV.parents[1]/'node_modules/typescript/bin/tsc'),'--noEmit','-p','.'],cwd=FV,capture_output=True,text=True)
    L=[l for l in t.stdout.splitlines() if l.startswith((f'reels/{slug}/','src/'))]
    if L: fallas.append('TypeScript:\n'+'\n'.join(L[:15]))
    malos={r'\buse(State|Effect|LayoutEffect)\b':'estado o efecto de React',r'Math\.random|Date\.now|new Date|setTimeout|setInterval':'azar o reloj real',
      r'\b(transition|animation)\s*:\s*["\'`]':'transición o animación CSS',r'\bas any\b|:\s*any\b|@ts-':'any o ts-ignore',r'TODO|FIXME|lorem|placeholder|Animatic|return null;?\s*\}?;?\s*//\s*pendiente':'relleno o pendiente',
      r'\bf\s*[<>]=?\s*\d{2,}':'tiempo fijo en vez de cue()',r'from\s+"\.\./\.\./(?!\.\./src)[a-z]':'importa de otro reel'}
    tsx=[p for p in S.rglob('*.ts*')]; todo=''
    for p in tsx:
        c=p.read_text(); todo+=c; n=len(c.splitlines()); rel=p.relative_to(R)
        if n>300: fallas.append(f'{rel}: {n} líneas (máximo 300)')
        for i,l in enumerate(c.splitlines(),1):
            for k,m in malos.items():
                if re.search(k,l) and not l.strip().startswith(('//','*','/*')): fallas.append(f'{rel}:{i} {m}: {l.strip()[:90]}')
            for x in re.findall(r'fontSize\s*[:=]\s*\{?\s*(\d+(?:\.\d+)?)',l):
                if float(x)<28: fallas.append(f'{rel}:{i} letra de {x} px (mínimo 28)')
    b=S/'beats.ts'; nb=len(re.findall(r'\bcue:\s*["\']',b.read_text())) if b.exists() else 0
    if nb<dur-2: fallas.append(f'beats.ts: {nb} planos para {dur:.0f} segundos (mínimo uno por segundo)')
    for k in ('mundo.ts','objetos'):
        if not (S/k).exists(): fallas.append(f'falta scenes/{k}')
    sj=R/'sonidos.json'
    if not sj.exists(): fallas.append('falta sonidos.json (efectos de sonido). Lee la sección 5 de ../_control/ESTRUCTURA.md y créalo')
    else:
        try:
            C=json.loads(sj.read_text()); W=json.loads((R/'words.json').read_text()); SF={p.stem for p in (FV/'reels/_control/sfx').glob('*.mp3')}; nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
            pos={}
            for i,sx in enumerate(W['scenes']):
                fin=W['scenes'][i+1]['firstWord'] if i+1<len(W['scenes']) else len(W['words']); pos[sx['id']]=[nz(x['w']) for x in W['words'][sx['firstWord']:fin]]
            for c in C:
                if c.get('sonido') not in SF: fallas.append(f'sonidos.json: no existe el sonido {c.get("sonido")}')
                if pos.get(c.get('escena'),[]).count(nz(c.get('palabra','')))<c.get('nth',1): fallas.append(f'sonidos.json: la palabra {c.get("palabra")} no se dice en la escena {c.get("escena")}')
            if len(C)<dur*.55: fallas.append(f'sonidos.json: {len(C)} efectos, mínimo {int(dur*.55)+1}')
            if len(C)>dur*1.3: fallas.append(f'sonidos.json: {len(C)} efectos, máximo {int(dur*1.3)}: ensucian la voz')
            if len({c.get('sonido') for c in C})<9: fallas.append('sonidos.json: usa al menos 9 sonidos distintos')
        except Exception as e: fallas.append(f'sonidos.json mal formado: {e}')
    ids=re.findall(r'^== (\S+)',(R/'caption.txt').read_text(),re.M); idx=(S/'index.tsx').read_text()
    fallas+=[f'index.tsx no tiene la escena {i}' for i in ids if not re.search(rf'\b{i}\s*:',idx)]
    if 'Escena sin construir' in todo: fallas.append('todavía hay escenas sin construir')
    if todo.count('keep = true')<len(ids): fallas.append('faltan escenas con keep = true')
else:
    import numpy as np
    fs=sorted((R/'stills').glob('t_*.png')); ts=[float(p.stem[2:]) for p in fs]
    raw=subprocess.run(['ffmpeg','-v','error','-pattern_type','glob','-i',str(R/'stills/t_*.png'),'-vf','scale=108:192,format=rgb24','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(-1,192,108,3).astype(float); m=np.ones(192,bool); m[28:52]=False; a=a[:,m]
    d=[np.abs(a[i+1]-a[i]).mean() for i in range(len(a)-1)]
    seg={}
    for i,x in enumerate(d): seg.setdefault(int(ts[i]),[]).append(x)
    quietos=[s for s,v in seg.items() if max(v)<2.2]
    if quietos: fallas.append('Segundos casi quietos, necesitan un cambio claro de plano o de acción: '+', '.join(map(str,quietos)))
    lentos=[ts[i] for i in range(1,len(d)) if d[i]<1.8 and d[i-1]<1.8]
    if lentos: fallas.append('ANIMACIÓN CONSTANTE: hay más de medio segundo casi quieto en: '+', '.join(f'{x:.2f}' for x in lentos[:40])+'. Ahí tienen que pasar tres cosas a la vez: cámara en viaje, acción nueva del objeto principal y reacción de algo secundario')
    golpes=sum(max(v)>9 for v in seg.values())
    if golpes<len(seg)*.4: fallas.append(f'Faltan golpes visuales: solo {golpes} de {len(seg)} segundos tienen un cambio fuerte (mínimo {int(len(seg)*.4)}). Agrega zooms bruscos, giros, choques y transformaciones a pantalla completa')
    if max(d[:3])<5: fallas.append('El primer segundo no golpea: casi no hay movimiento entre 0 y 0.75 s')
    if a[0].mean()<14: fallas.append('El cuadro 0 está casi negro: tiene que estar lleno')
    fin=np.abs(a[-1]-a[0]).mean()
    if fin>4: fallas.append(f'El último cuadro no es igual al primero (diferencia {fin:.1f}, máximo 4): el bucle se nota')
    lum=a[:,30:168].max(3)>70; llena=lum.mean((1,2))*100
    if np.median(llena)<17: fallas.append(f'LLENA LA PANTALLA: en promedio solo el {np.median(llena):.0f} % del cuadro tiene imagen visible (mínimo 17 %). Todo se ve pequeño, oscuro y centrado. Agranda los objetos hasta 85-130 % del ancho, deja que sangren por los bordes y lleguen a y 1920, usa interfaces claras o naranja encendido en vez de oscuro sobre oscuro. La zona 520-1450 es solo para TEXTO, no para la imagen')
    if (llena>35).mean()<.2: fallas.append(f'Solo {(llena>35).mean()*100:.0f} % de los cuadros son a pantalla completa (mínimo 20 %): haz planos donde un objeto claro o naranja se salga por los bordes')
    esq=np.stack([a[:,:20,:10],a[:,:20,-10:]]).max(4).mean((0,2,3)); 
    if (esq>48).mean()>.5: fallas.append('FONDO: el fondo quedó café o de color. Tiene que ser negro cálido #0C0A09 con brillo naranja detrás, como assets/refs/estilo-hotspot. Conserva el tamaño grande de los objetos, pero quita el fondo pintado y la franja oscura detrás de los subtítulos')
    if (R/'direccion.txt').exists(): fallas.append('DIRECCIÓN DE ARTE: '+(R/'direccion.txt').read_text())
    vacios=[ts[i] for i in range(len(a)) if a[i].mean()<9]
    if vacios: fallas.append('Cuadros casi vacíos en: '+', '.join(f'{x:.2f}' for x in vacios[:15]))
print('\n'.join('FALLA '+x for x in fallas) if fallas else 'TODO EN VERDE'); sys.exit(bool(fallas))
