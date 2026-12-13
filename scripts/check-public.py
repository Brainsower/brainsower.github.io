#!/usr/bin/env python3
"""Fails if an Actor with `public: false` in _data/products.yml still has a published page.
Run from the repo root before every push. Pages of a non-public Actor need `published: false`."""
import yaml,re,glob,sys
bad=[]
for p in yaml.safe_load(open('_data/products.yml')):
    if p.get('public') is not False: continue
    for f in (p['actor'],p['tutorial']):
        path=f.strip('/')+'.md'
        fm=yaml.safe_load(re.match(r'---\n(.*?)\n---',open(path).read(),re.S).group(1))
        if fm.get('published') is not False and not fm.get('publish_before_actor'): bad.append(path)  # publish_before_actor: true = CEO-approved early publication (Apify link 404 accepted)
if bad: sys.exit('Published pages of non-public Actors: '+', '.join(bad))
print('OK')
