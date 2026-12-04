#!/usr/bin/env python3
"""Gera data/exercicios.js e data/instrucoes-en.json a partir do Free Exercise DB.

Uso: python3 tools/build_library.py caminho/para/exercises.json
Fonte: https://github.com/yuhonas/free-exercise-db (domínio público, Unlicense).
Os nomes em português ficam em tools/nomes_pt.txt e o passo a passo em português
em tools/como_executar_pt.json.
"""
import json, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = json.load(open(sys.argv[1], encoding='utf8'))
by_id = {x['id']: x for x in src}
names = [l.rstrip('\n').split('|', 1) for l in open(os.path.join(ROOT, 'tools/nomes_pt.txt'), encoding='utf8') if l.strip()]
how = json.load(open(os.path.join(ROOT, 'tools/como_executar_pt.json'), encoding='utf8'))
CAT = {'strength': 'forca', 'powerlifting': 'forca', 'cardio': 'cardio', 'stretching': 'alongamento'}
EQ = {'barbell': 'barra', 'dumbbell': 'halteres', 'cable': 'polia', 'machine': 'maquina', 'body only': 'corpo',
      'e-z curl bar': 'barraw', 'exercise ball': 'bola', 'other': 'outro', None: 'corpo'}
LV = {'beginner': 1, 'intermediate': 2, 'expert': 3}
lib, en = [], {}
for i, pt in names:
    x = by_id[i]
    lib.append({'id': i, 'n': pt, 'en': x['name'], 'c': CAT[x['category']], 'e': EQ.get(x.get('equipment'), 'outro'),
                'l': LV[x['level']], 'p': x['primaryMuscles'], 's': x['secondaryMuscles'],
                'k': 1 if x.get('mechanic') == 'compound' else 0, 'h': 1 if i in how else 0})
    en[i] = x['instructions']
lib.sort(key=lambda e: e['n'])
os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
with open(os.path.join(ROOT, 'data/exercicios.js'), 'w', encoding='utf8') as f:
    f.write('/* Gerado por tools/build_library.py. Fonte: Free Exercise DB (domínio público). */\n')
    f.write('window.EXS=' + json.dumps(lib, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write('window.HOWPT=' + json.dumps(how, ensure_ascii=False, separators=(',', ':')) + ';\n')
json.dump(en, open(os.path.join(ROOT, 'data/instrucoes-en.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(lib), 'exercícios;', len(how), 'com passo a passo em português')
