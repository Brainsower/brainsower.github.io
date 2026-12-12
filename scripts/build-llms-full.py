#!/usr/bin/env python3
"""Regenerates llms-full.txt (full tutorial text in Markdown). Run from the repo root after editing tutorials."""
import re,glob,yaml
BASE='https://brainsower.github.io'
prods={p['slug']:p for p in yaml.safe_load(open('_data/products.yml'))}
out=['# BrainSower Monitoring: full tutorials','',
 '> Full text of the tutorials for the BrainSower Actors on the Apify Store. Index: '+BASE+'/llms.txt','']
for f in sorted(glob.glob('tutorials/*.md')):
    s=open(f).read(); m=re.match(r'---\n(.*?)\n---\n(.*)',s,re.S)
    fm=yaml.safe_load(m.group(1))
    if 'product' not in fm or prods[fm['product']].get('public') is False: continue
    body=re.sub(r'<script.*?</script>\s*','',m.group(2),flags=re.S).strip()
    body=re.sub(r'<h3 id="[^"]*">(.*?)</h3>',r'### \1',body)
    body=re.sub(r'\]\((/[^)]*)\)',lambda x:']('+BASE+x.group(1)+')',body)
    body=re.sub(r'^(#{1,6}) ',lambda x:'#'+x.group(1)+' ',body,flags=re.M)
    out+=['---','',f"# {fm['title']}",'',f"Source: {BASE}{fm['permalink']}",'',body,'']
open('llms-full.txt','w').write('\n'.join(out))
