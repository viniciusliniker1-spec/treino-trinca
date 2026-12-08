#!/usr/bin/env python3
"""Gera data/alimentos.js a partir da TACO em JSON.

Fonte: Tabela Brasileira de Composição de Alimentos (TACO), 4ª edição revisada e
ampliada, NEPA/UNICAMP, 2011. "Reprodução parcial ou total permitida, desde que
citada a fonte." JSON extraído do PDF oficial por github.com/IgorFZ/taco-br.

Uso: python3 tools/build_alimentos.py taco4.json
Saída: data/alimentos.js com window.TACO = [[id, nome, grupo, kcal, prot, carb, gord, fibra, sodio_mg], ...]
Valores por 100 g de parte comestível (bebidas: 100 ml). Traço e "não aplicável" viram 0.
As medidas caseiras em PORCOES são aproximadas e servem só para facilitar o registro.
"""
import json, re, sys, os, importlib.util

GRUPOS = ['Cereais', 'Verduras e legumes', 'Frutas', 'Gorduras e óleos', 'Peixes e frutos do mar', 'Carnes',
          'Leite e derivados', 'Bebidas', 'Ovos', 'Doces e açúcares', 'Diversos', 'Industrializados',
          'Pratos prontos', 'Leguminosas', 'Nozes e sementes']

# (regex na descrição, [(medida, gramas), ...]) — a primeira regra que casar vale.
PORCOES = [
    (r'^Arroz, .*cozido', [('colher de sopa cheia', 25), ('escumadeira', 90)]),
    (r'^Feijão, .*cozido|^Lentilha, cozida', [('colher de sopa', 17), ('concha média', 140)]),
    (r'^Ovo, de galinha, inteiro', [('unidade', 50)]),
    (r'^Ovo, de galinha, clara', [('unidade', 33)]),
    (r'^Ovo, de galinha, gema', [('unidade', 17)]),
    (r'^Ovo, de codorna', [('unidade', 10)]),
    (r'^Omelete', [('unidade (2 ovos)', 110)]),
    (r'^Pão, trigo, francês', [('unidade', 50)]),
    (r'^Pão, de queijo', [('unidade média', 40)]),
    (r'^Pão, .*forma', [('fatia', 25)]),
    (r'^Torrada', [('unidade', 8)]),
    (r'^Biscoito, salgado, cream cracker|^Biscoito, doce, maisena', [('unidade', 6)]),
    (r'^Biscoito, doce, recheado', [('unidade', 15)]),
    (r'^Tapioca', [('unidade média', 80)]),
    (r'^Cuscuz, de milho', [('fatia média', 100)]),
    (r'^Aveia', [('colher de sopa', 15)]),
    (r'^Granola|^Cereal matinal|^Cereais, milho, flocos', [('xícara', 30)]),
    (r'^Banana, nanica', [('unidade média', 100)]),
    (r'^Banana, (prata|maçã|ouro|figo)', [('unidade média', 70)]),
    (r'^Maçã', [('unidade média', 130)]),
    (r'^Pêra, ', [('unidade média', 130)]),
    (r'^(Laranja|Mexerica|Tangerina), [^,]+, crua', [('unidade média', 140)]),
    (r', suco$|^Laranja, .*suco|^Tangerina, .*suco', [('copo (200 ml)', 200)]),
    (r'^Mamão, Papaia', [('meia unidade', 150)]),
    (r'^Mamão, Formosa', [('fatia média', 170)]),
    (r'^Melancia|^Melão|^Abacaxi, cru', [('fatia média', 150)]),
    (r'^Manga, (Haden|Palmer|Tommy)', [('unidade média', 200)]),
    (r'^Morango', [('unidade', 12)]),
    (r'^Uva, (Itália|Rubi)', [('cacho pequeno', 100)]),
    (r'^Kiwi|^Goiaba, (branca|vermelha)|^Caqui', [('unidade média', 90)]),
    (r'^Abacate', [('colher de sopa', 30)]),
    (r'^Açaí, polpa', [('pacote de polpa', 100)]),
    (r'^Leite, de vaca, (integral|desnatado, UHT|achocolatado)$|^Leite, de vaca, desnatado, UHT|^Leite, de cabra|^Leite, fermentado|^Soja, extrato solúvel, natural', [('copo (200 ml)', 200), ('xícara (240 ml)', 240)]),
    (r'^Leite, de vaca, .*pó|^Soja, extrato solúvel, pó', [('colher de sopa', 16)]),
    (r'^Iogurte|^Bebida láctea', [('pote', 170)]),
    (r'^Queijo, requeijão', [('colher de sopa', 30)]),
    (r'^Queijo, parmesão', [('colher de sopa (ralado)', 10)]),
    (r'^Queijo, (mozarela|prato|pasteurizado)', [('fatia', 15)]),
    (r'^Queijo, (minas|ricota)', [('fatia média', 30)]),
    (r'^Queijo, petit suisse', [('pote', 45)]),
    (r'^Creme de Leite', [('colher de sopa', 15)]),
    (r'^Leite, condensado|^Doce, de leite', [('colher de sopa', 20)]),
    (r'^Azeite|^Óleo', [('colher de sopa', 12), ('colher de chá', 4)]),
    (r'^Manteiga|^Margarina', [('colher de chá', 5), ('colher de sopa', 14)]),
    (r'^Maionese', [('colher de sopa', 15)]),
    (r'^Açúcar|^Achocolatado|^Capuccino', [('colher de chá', 5), ('colher de sopa', 12)]),
    (r'^Mel, |^Melado', [('colher de sopa', 20)]),
    (r'^Café, infusão', [('xícara de café (50 ml)', 50), ('xícara (180 ml)', 180)]),
    (r'^Chá, ', [('xícara (180 ml)', 180)]),
    (r'^Refrigerante|^Cerveja', [('lata (350 ml)', 350), ('copo (200 ml)', 200)]),
    (r'^Coco, água|^Bebida isotônica|^Cana, caldo', [('copo (200 ml)', 200)]),
    (r'^Castanha-do-Brasil', [('unidade', 4)]),
    (r'^Amendoim|^Castanha-de-caju|^Amêndoa|^Noz', [('punhado', 30)]),
    (r'^Paçoca', [('unidade', 20)]),
    (r'^Linhaça|^Gergelim', [('colher de sopa', 10)]),
    (r'^Fécula|^Polvilho|^Farinha, ', [('colher de sopa', 10)]),
    (r'^Mandioca, farofa', [('colher de sopa', 15)]),
    (r'^Batata, (doce|inglesa), cozida|^Mandioca, cozida|^Cará, cozido', [('colher de servir', 60)]),
    (r'^Macarrão, molho|^Nhoque|^Lasanha, massa fresca, cozida|^Yakisoba|^Estrogonofe|^Feijoada|^Feijão tropeiro', [('pegador / concha', 110)]),
    (r'^(Alface|Rúcula|Agrião|Couve|Acelga|Espinafre|Chicória|Almeirão)', [('prato de sobremesa', 30)]),
    (r'^(Tomate, com semente|Pepino|Cenoura, crua|Beterraba)', [('colher de sopa (picado)', 15), ('unidade média', 100)]),
    (r'^(Brócolis|Couve-flor|Abobrinha|Chuchu|Vagem|Cenoura, cozida|Abóbora)', [('colher de sopa', 20), ('pires', 70)]),
    (r'^Frango, peito|^Carne, bovina, (?!.*(moído|bucho|língua|charque|seca|costela|almôndegas|fígado)).*(grelhad|cozid)|^Peixe|^Tilápia|^Salmão|^Merluza|^Pescada', [('filé médio', 120)]),
    (r'^Atum, conserva|^Sardinha, conserva', [('lata drenada', 85)]),
    (r'^Hambúrguer', [('unidade', 56)]),
    (r'^Presunto|^Apresuntado|^Mortadela|^Peru, |^Salame', [('fatia', 15)]),
    (r'^Soja, queijo \(tofu\)', [('fatia', 40)]),
    (r'^Chocolate', [('quadradinho', 5), ('barra pequena', 25)]),
        (r'^Shoyu', [('colher de sopa', 15)]),
    (r'^Azeitona', [('unidade', 4)]),
    (r'^Pipoca', [('xícara', 8)]),
]


# ---------- Preparos caseiros (receitas calculadas a partir da TACO) ----------
PREP_CAT = [['cafe', 'Café da manhã'], ['ovos', 'Ovos'], ['pratos', 'Pratos'], ['marmitas', 'Marmitas fit'], ['carnes', 'Carnes e proteínas'],
            ['acomp', 'Acompanhamentos'], ['saladas', 'Saladas'], ['sopas', 'Sopas'], ['lanches', 'Lanches'], ['doces', 'Doces'],
            ['bebidas', 'Bebidas'], ['classicos', 'Clássicos brasileiros']]

# Leite fluido da TACO (457, 458) vem sem valores ("em reavaliação"). Estimado pelo leite em pó, tudo dentro da TACO:
# integral = 13 g de pó integral (459) + água; desnatado = 10 g de pó desnatado (456) + água, por 100 g.
LEITE = {458: (459, 0.13), 457: (456, 0.10)}
# Itens da TACO sem energia que não dá para estimar: ficam fora da busca.
OCULTOS = {450, 591, 516, 517}

NOME_CURTO = {260: 'azeite', 489: 'ovo', 272: 'óleo', 157: 'tomate', 107: 'cebola', 261: 'manteiga', 3: 'arroz branco', 124: 'goma (fécula de mandioca)',
              110: 'cenoura', 463: 'queijo mozarela', 182: 'banana', 77: 'alface', 408: 'frango cozido', 410: 'frango grelhado', 7: 'aveia',
              494: 'açúcar', 561: 'feijão carioca', 91: 'batata cozida', 159: 'molho de tomate', 53: 'pão francês', 468: 'requeijão',
              326: 'carne moída', 461: 'queijo minas', 88: 'batata-doce cozida', 439: 'presunto', 488: 'ovo cozido', 533: 'cuscuz', 52: 'pão de forma integral',
              507: 'mel', 377: 'patinho grelhado', 546: 'legumes no vapor', 100: 'brócolis', 129: 'mandioca cozida', 453: 'leite condensado',
              239: 'morango', 40: 'macarrão cru', 35: 'farinha de trigo', 144: 'pimentão', 222: 'maçã', 471: 'café', 447: 'creme de leite',
              220: 'limão', 486: 'clara cozida', 490: 'ovo frito', 63: 'torrada', 448: 'iogurte natural', 449: 'iogurte desnatado',
              226: 'mamão', 1: 'arroz integral', 459: 'leite em pó integral', 456: 'leite em pó desnatado', 458: 'leite integral', 457: 'leite desnatado',
              263: 'margarina', 594: 'linhaça', 168: 'açaí', 214: 'laranja', 164: 'abacaxi', 235: 'melancia', 478: 'água de coco'}


def nome_curto(a):
    if a['id'] in NOME_CURTO:
        return NOME_CURTO[a['id']]
    d = re.sub(r'\([^)]*\)', '', a['descricao']).strip()
    parts = [x.strip() for x in d.split(',') if x.strip()]
    return ' '.join(parts[:2]).lower()


def fmt_g(q):
    q = round(q, 1)
    return str(int(q)) if q == int(q) else str(q).replace('.', ',')


def preparos(taco):
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'preparos_spec.py')
    sp = importlib.util.spec_from_file_location('preparos_spec', path); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    T = {a['id']: a for a in taco['alimentos']}
    cats = [c[0] for c in PREP_CAT]
    keys = [('energia_kcal', 'composicao_centesimal'), ('proteina_g', 'composicao_centesimal'), ('carboidrato_g', 'composicao_centesimal'),
            ('lipideos_g', 'composicao_centesimal'), ('fibra_alimentar_g', 'composicao_centesimal'), ('sodio_mg', 'minerais')]
    def val(a, k, sec):
        x = (a.get(sec) or {}).get(k); return x if isinstance(x, (int, float)) else 0
    out, ids, bad = [], set(), []
    for r in m.P:
        assert r['id'] not in ids, 'id repetido ' + r['id']; ids.add(r['id'])
        assert r['cat'] in cats, 'categoria inválida ' + r['cat']
        tot = [0.0] * 6; g = 0.0; txt = []
        for i, q in r['ing']:
            lista = [(i, q)]
            if i in LEITE:
                po, f = LEITE[i]; lista = [(po, q * f), (0, q * (1 - f))]
            for j, qq in lista:
                g += qq
                if j == 0:
                    continue
                a = T.get(j)
                if not a:
                    bad.append((r['id'], j)); continue
                for k, (key, sec) in enumerate(keys):
                    tot[k] += val(a, key, sec) * qq / 100
            if i == 0:
                continue
            a = T.get(i)
            if a: txt.append(f"{nome_curto(a)} {fmt_g(q)} g" if i not in (489,) else f"ovo ({fmt_g(q)} g)")
        peso = round(g * r['fator'])
        k100 = lambda x, d=1: round(x / peso * 100, d)
        out.append([r['id'], r['nome'], cats.index(r['cat']), round(tot[0] / peso * 100), k100(tot[1]), k100(tot[2]), k100(tot[3]), k100(tot[4]),
                    round(tot[5] / peso * 100), r['porcao'], peso, r['alias'], ' · '.join(txt)])
    if bad:
        sys.exit('ERRO: ingrediente(s) inexistente(s) na TACO: ' + str(bad))
    return out


ALIAS = {'aipim': 'mandioca', 'macaxeira': 'mandioca', 'mussarela': 'mozarela', 'mucarela': 'mozarela', 'goma': 'fecula', 'polvilho de tapioca': 'fecula',
         'frango desfiado': 'frango', 'peito de frango': 'frango peito', 'patinho moido': 'moido', 'carne moida': 'moido',
         'feijao preto': 'feijao preto', 'batata-doce': 'batata doce', 'abobora cabotia': 'cabotian', 'cabotia': 'cabotian',
         'mexerica': 'mexerica', 'bergamota': 'mexerica', 'aveia em flocos': 'aveia', 'requeijao cremoso': 'requeijao',
         'queijo branco': 'minas', 'queijo minas': 'minas', 'iogurte grego': 'iogurte', 'nescau': 'achocolatado', 'toddy': 'achocolatado',
         'cafe com leite': 'cafe leite', 'pf': 'prato feito', 'prato feito': 'prato feito', 'marmita fit': 'marmita', 'strogonoff': 'estrogonofe',
         'x burguer': 'x-burguer', 'xis': 'x-burguer', 'hot dog': 'cachorro-quente', 'couve-flor': 'couve flor'}


def num(v):
    return round(float(v), 1) if isinstance(v, (int, float)) else 0


def main(src, out):
    t = json.load(open(src, encoding='utf-8'))
    gidx = {g['nome']: i for i, g in enumerate(t['grupos'])}
    rows, por = [], {}
    for a in t['alimentos']:
        c = a['composicao_centesimal']; m = a.get('minerais') or {}
        d = a['descricao'].strip()
        if a['id'] in LEITE:  # leite fluido sem valores na TACO: estimado pelo leite em pó
            po, f = LEITE[a['id']]; b = [x for x in t['alimentos'] if x['id'] == po][0]; bc = b['composicao_centesimal']; bm = b.get('minerais') or {}
            row = [a['id'], d + ' (valores estimados)', gidx[a['grupo']], round(num(bc.get('energia_kcal')) * f), round(num(bc.get('proteina_g')) * f, 1),
                   round(num(bc.get('carboidrato_g')) * f, 1), round(num(bc.get('lipideos_g')) * f, 1), round(num(bc.get('fibra_alimentar_g')) * f, 1), round(num(bm.get('sodio_mg')) * f)]
        else:
            row = [a['id'], d, gidx[a['grupo']], round(num(c.get('energia_kcal'))), num(c.get('proteina_g')),
                   num(c.get('carboidrato_g')), num(c.get('lipideos_g')), num(c.get('fibra_alimentar_g')),
                   round(num(m.get('sodio_mg')))]
        if a['id'] in OCULTOS:
            row.append(1)
        rows.append(row)
        for rx, p in PORCOES:
            if re.search(rx, a['descricao'].strip()):
                por[a['id']] = p; break
    js = ('/* TACO 4ª ed. (NEPA/UNICAMP, 2011): reprodução permitida citando a fonte. Gerado por tools/build_alimentos.py. */\n'
          'window.TACO_G=' + json.dumps(GRUPOS, ensure_ascii=False) + ';\n'
          'window.TACO=' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n'
          'window.TACO_POR=' + json.dumps(por, ensure_ascii=False, separators=(',', ':')) + ';\n')
    prep = preparos(t)
    js += ('/* Preparos caseiros: receitas calculadas a partir da TACO (tools/preparos_spec.py). [id, nome, cat, kcal, P, C, G, fibra, sódio (por 100 g), porção, peso da porção (g), sinônimos, ingredientes] */\n'
           'window.PREP_CAT=' + json.dumps(PREP_CAT, ensure_ascii=False, separators=(',', ':')) + ';\n'
           'window.PREP=' + json.dumps(prep, ensure_ascii=False, separators=(',', ':')) + ';\n'
           'window.ALIAS=' + json.dumps(ALIAS, ensure_ascii=False, separators=(',', ':')) + ';\n')
    open(out, 'w', encoding='utf-8').write(js)
    print(len(prep), 'preparos;', len(rows), 'alimentos,', len(por), 'com medidas caseiras ->', out, len(js.encode()), 'bytes')


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    main(sys.argv[1] if len(sys.argv) > 1 else 'taco4.json', os.path.join(here, '..', 'data', 'alimentos.js'))
