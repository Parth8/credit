# usage: apply.py [--dry] patches.jsonl ...   each line: {"f","old","new","why","src","sev","conf"}
import json,sys,os
dry='--dry' in sys.argv; root='/home/user/credit/'; ok=bad=0
for p in [a for a in sys.argv[1:] if a!='--dry']:
  for i,l in enumerate(open(p,encoding='utf-8'),1):
    if not l.strip(): continue
    try:
      d=json.loads(l); fp=root+d['f']; s=open(fp,encoding='utf-8').read(); c=s.count(d['old'])
      if '—' in d['new'] and '—' not in d['old']: raise ValueError('em dash in new')
      if c!=1: raise ValueError(f'old matches {c} times')
      if fp.endswith('.js') or fp.endswith('.html'):
        if d['new'].count("'")!=d['old'].count("'"): print(f'WARN {p}:{i} straight-quote count differs')
      if not dry: open(fp,'w',encoding='utf-8').write(s.replace(d['old'],d['new'],1))
      ok+=1
    except Exception as e: bad+=1; print(f'BAD {p}:{i} {e}')
print('ok',ok,'bad',bad)
