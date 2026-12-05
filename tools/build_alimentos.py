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
import json, re, sys, os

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


def num(v):
    return round(float(v), 1) if isinstance(v, (int, float)) else 0


def main(src, out):
    t = json.load(open(src, encoding='utf-8'))
    gidx = {g['nome']: i for i, g in enumerate(t['grupos'])}
    rows, por = [], {}
    for a in t['alimentos']:
        c = a['composicao_centesimal']; m = a.get('minerais') or {}
        d = a['descricao'].strip()
        rows.append([a['id'], d, gidx[a['grupo']], round(num(c.get('energia_kcal'))), num(c.get('proteina_g')),
                     num(c.get('carboidrato_g')), num(c.get('lipideos_g')), num(c.get('fibra_alimentar_g')),
                     round(num(m.get('sodio_mg')))])
        for rx, p in PORCOES:
            if re.search(rx, d):
                por[a['id']] = p; break
    js = ('/* TACO 4ª ed. (NEPA/UNICAMP, 2011): reprodução permitida citando a fonte. Gerado por tools/build_alimentos.py. */\n'
          'window.TACO_G=' + json.dumps(GRUPOS, ensure_ascii=False) + ';\n'
          'window.TACO=' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n'
          'window.TACO_POR=' + json.dumps(por, ensure_ascii=False, separators=(',', ':')) + ';\n')
    open(out, 'w', encoding='utf-8').write(js)
    print(len(rows), 'alimentos,', len(por), 'com medidas caseiras ->', out, len(js.encode()), 'bytes')


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    main(sys.argv[1] if len(sys.argv) > 1 else 'taco4.json', os.path.join(here, '..', 'data', 'alimentos.js'))
