#!/usr/bin/env python3
"""'따라가기' 탭이 쓰는 img/tree.js, img/stats.js 를 만든다. 새 시즌에 한 번씩 돌린다.

사용법: python3 follow_data.py <PoB tree.json> <poe2db data_kr.json> <거래소 stats.json> <PoB Gems.lua> <img 폴더>
  PoB tree.json      PathOfBuilding-PoE2 저장소 src/TreeData/<버전>/tree.json (노드 번호와 위치)
  poe2db data_kr     https://poe2db.tw/data/passive-skill-tree/<버전>/data_kr.json (한글 이름·효과)
  PoB Gems.lua       같은 저장소 src/Data/Gems.lua (정신력 젬 구분)
  거래소 stats.json  https://pathofexile2.com/api/trade/data/stats (옵션 번호)
"""
import json, math, os, re, sys

pob, kr, trade = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:4])
gems, out = open(sys.argv[4], encoding='utf-8').read(), sys.argv[5]


def plain(s):
    """[Shock|감전] 같은 표시를 화면 글자로 바꾼다"""
    return re.sub(r'\[(?:[^\]|]*\|)?([^\]]*)\]', r'\1', str(s or '')).strip()


R, A, G = pob['constants']['orbitRadii'], pob['constants']['orbitAnglesByOrbit'], pob['groups']
names = {str(v['skill']): v for v in kr['nodes'].values() if v.get('skill') is not None}
icons, icon_no, nodes, edges = [], {}, {}, []


def icon(p):
    p = re.sub(r'\.(dds|png)$', '', p or '')
    if p not in icon_no:
        icon_no[p] = len(icons)
        icons.append(p)
    return icon_no[p]


for i, n in pob['nodes'].items():
    if n.get('isOnlyImage'):
        continue
    g, k = G[n['group'] - 1], names.get(i, {})
    a, r = A[n['orbit']][n['orbitIndex']], R[n['orbit']]
    x, y = g['x'] + math.sin(a) * r, g['y'] - math.cos(a) * r
    kind = (5 if 'classesStart' in n else 4 if n.get('isAttribute') else 3 if n.get('isJewelSocket')
            else 2 if n.get('isKeystone') else 1 if n.get('isNotable') else 0)
    # [x, y, 종류(0 소형 1 주요 2 핵심 3 주얼 홈 4 능력치 5 시작점), 그림, 이름, 효과, 전직]
    row = [round(x), round(y), kind, icon(n.get('icon')), plain(k.get('name')) or n['name'],
           [plain(s) for s in k.get('stats') or n.get('stats') or []]]
    if n.get('ascendancyName'):
        row.append(n['ascendancyName'])
        if n.get('isAscendancyStart'):
            row.append(1)
    nodes[i] = row
for i, n in pob['nodes'].items():
    for c in n['connections']:
        j, m = str(c['id']), pob['nodes'].get(str(c['id']))
        if i not in nodes or j not in nodes or i == j or n.get('ascendancyName') != m.get('ascendancyName'):
            continue
        e = [int(i), int(j)]
        # 같은 원 위에서 이어지면 곡선으로 그린다: 중심과 반지름
        if n['group'] == m['group'] and n['orbit'] == m['orbit'] and n['orbit'] and not c.get('orbit'):
            g = G[n['group'] - 1]
            e += [round(g['x']), round(g['y']), round(R[n['orbit']])]
        edges.append(e)
start = {}
for c in pob['classes']:
    for a in c['ascendancies']:
        start[a['name']] = c['name']


def dump(name, var, v):
    p = os.path.join(out, name)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(f'window.{var}=' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) + ';')
    print(name, os.path.getsize(p))


ids_ko = {a.get('id'): plain(a.get('name')) for c in kr['classes'] for a in c.get('ascendancies') or []}
ko = {a['name']: ids_ko[a['internalId']] for c in pob['classes'] for a in c['ascendancies'] if ids_ko.get(a['internalId'])}
spirit = sorted({m[1] for b in re.split(r'\n\t\["Metadata', gems) if re.search(r'\bpersistent = true', b)
                 and re.search(r'grants_active_skill = true', b) for m in [re.search(r'\n\t\tname = "([^"]+)"', b)] if m})
# a 전직 영어 이름 → 직업, k 전직 영어 이름 → 한글, p 정신력을 쓰는 젬
dump('tree.js', 'TR', {'i': icons, 'n': nodes, 'e': edges, 'a': start, 'k': ko, 'p': spirit})
ids = {}
for c in trade['result']:
    if c['id'] in ('explicit', 'implicit', 'enchant'):
        for e in c['entries']:
            t = re.sub(r'\s+', ' ', e['text']).strip().lower()
            n = e['id'].split('.', 1)[1]
            ids.setdefault(t, {}).setdefault(c['id'][:2], []).append(n[5:] if n.startswith('stat_') else n)
# {옵션 글: [ex 번호들, im 번호들, en 번호들]}
dump('stats.js', 'TS', {t: [v.get(k, []) for k in ('ex', 'im', 'en')] for t, v in ids.items()})
print('노드', len(nodes), '선', len(edges), '그림', len(icons), '한글 없음', sum(1 for i in nodes if i not in names),
      '옵션', len(ids), '번호 여러 개', sum(len(x) > 1 for v in ids.values() for x in v.values()))
