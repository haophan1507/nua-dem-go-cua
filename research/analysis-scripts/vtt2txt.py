import re,sys,glob,os
for f in sys.argv[1:]:
    lines=open(f,encoding='utf-8').read().split('\n')
    out=[];last='';t=None
    for l in lines:
        m=re.match(r'(\d+):(\d+):(\d+)\.\d+ -->',l)
        if m: t=int(m[1])*3600+int(m[2])*60+int(m[3]);continue
        l=re.sub(r'<[^>]+>','',l).strip()
        if not l or l.startswith(('WEBVTT','Kind:','Language:')) or l==last: continue
        if out and l in out[-1][1]: continue
        out.append((t,l));last=l
    base=os.path.basename(f).split('.')[0]
    with open(f'txt/{base}.txt','w') as o:
        for t,l in out: o.write(f'[{t//60:02d}:{t%60:02d}] {l}\n')
