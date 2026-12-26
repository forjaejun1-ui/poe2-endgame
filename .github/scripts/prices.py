#!/usr/bin/env python3
"""poe.ninja 시세를 받아 공략집이 읽는 price.json, hist.json 을 새로 쓴다.

사용법: python3 prices.py <폴더>
폴더 안의 지난 price.json, hist.json, keys.json 을 읽고 같은 자리에 새 값을 쓴다.

price.json  l 리그, t 시세 시각, c 확인 시각, e 못 받은 게 있으면 1, ex/ch 1딥당 엑잘/카옷,
            i [번호, 분류, 이름, 베이스, 딥 가격, 거래량, 1시간%, 24시간%, 7일%, 7일 흐름]
            거래가 적은데 값이 최근 하루의 2배 넘게 튄 줄은 뒤에 null, null, 하루 가운뎃값이 더 붙는다
hist.json   [[시각, ex, ch, "번호 순서대로 가격"], ...]
keys.json   번호 순서대로 [분류, 이름, 베이스]. 번호는 한 번 정하면 바꾸지 않는다.
"""
import gzip, json, os, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from decimal import Decimal
from email.utils import parsedate_to_datetime
from statistics import median

API = 'https://poe.ninja/poe2/api/'
EXCHANGE = ['Currency', 'Ritual', 'Fragments', 'Abyss', 'UncutGems', 'LineageSupportGems', 'Essences', 'Ultimatum',
            'Idols', 'Runes', 'Expedition', 'Delirium', 'Breach', 'Verisium', 'Forgemarks']
STASH = ['UniqueWeapons', 'UniqueArmours', 'UniqueAccessories', 'UniqueFlasks', 'UniqueCharms', 'UniqueJewels',
         'UniqueTablets', 'UniqueSanctumRelics', 'PrecursorTablets']
API_NAME = {'Ultimatum': 'SoulCores'}  # 공략집에서 쓰는 이름과 poe.ninja 이름이 다른 것
HOUR, DAY = 3600, 86400


def get(path, tries=3):
    for n in range(tries):
        try:
            req = urllib.request.Request(API + path, headers={'User-Agent': 'Mozilla/5.0 (compatible; price-reader)',
                                                              'Accept-Encoding': 'gzip', 'Accept': 'application/json'})
            with urllib.request.urlopen(req, timeout=30) as r:
                raw = r.read()
                if r.headers.get('Content-Encoding') == 'gzip':
                    raw = gzip.decompress(raw)
                # 중간 저장소(CDN)에 머문 시간을 빼야 진짜 시세 시각이 나온다
                made = parsedate_to_datetime(r.headers['Date']).timestamp() if r.headers.get('Date') else time.time()
                return json.loads(raw), int(made - int(r.headers.get('Age') or 0))
        except Exception as e:
            if n == tries - 1:
                raise
            print(f'다시 시도 {path}: {e}', file=sys.stderr)
            time.sleep(3 * (n + 1))


def find_league(old):
    try:
        for g in get('data/index-state')[0]['economyLeagues']:
            if g.get('indexed') and not g.get('hardcore') and not g.get('isPrivate'):
                return g['name']
    except Exception as e:
        print(f'::warning::리그 목록을 못 받음: {e}')
    return old.get('l')


def fetch(league, kind):
    """[(이름, 베이스, 가격, 거래량, 7일%, 흐름)], 시각, 환율"""
    where = 'exchange/current' if kind in EXCHANGE else 'stash/current/item'
    q = urllib.parse.urlencode({'league': league, 'type': API_NAME.get(kind, kind)}, quote_via=urllib.parse.quote)
    d, made = get(f'economy/{where}/overview?{q}')
    names = {x['id']: x['name'] for x in d.get('items') or []}
    rows, seen = [], set()
    for x in d['lines']:
        price = x.get('primaryValue')
        if kind in EXCHANGE:
            name, base, vol, sp = names.get(x['id']), None, x.get('volumePrimaryValue'), x.get('sparkline')
        else:
            name, base, vol, sp = x.get('name'), x.get('variant') or x.get('baseType'), None, x.get('sparkLine')
        if not name or not price or (name, base) in seen:
            continue
        seen.add((name, base))
        sp = sp or {}
        flow = sp.get('data') or []
        rows.append((name, base, price, vol, sp.get('totalChange'),
                     [r1(v) for v in flow] if all(v is not None for v in flow) else []))
    if not rows:
        raise ValueError('빈 목록')
    return rows, made, d['core']['rates']


def r1(v):
    v = round(v, 1)
    return int(v) if v == int(v) else v


def pct(new, old):
    if not old:
        return None
    v = (new / old - 1) * 100
    return r1(v) if abs(v) < 1000 else round(v)


def text(v):
    """지수 표기 없이 유효숫자 4자리"""
    return format(Decimal(f'{v:.4g}'), 'f') if v else ''


def thin(hist, now):
    """이틀은 전부, 2주는 3시간마다, 그 뒤는 하루 하나만 남긴다"""
    keep, used = [], set()
    for s in sorted(hist, key=lambda s: -s[0]):
        age = now - s[0]
        slot = s[0] if age <= 2 * DAY else ('h', s[0] // (3 * HOUR)) if age <= 14 * DAY else ('d', s[0] // DAY)
        if slot not in used:
            used.add(slot)
            keep.append(s)
    return keep[::-1]


def near(hist, t, want, lo, hi):
    c = [s for s in hist if lo <= t - s[0] <= hi]
    return min(c, key=lambda s: abs(t - s[0] - want)) if c else None


def usual(hist, t, n, price, vol):
    """거래가 적은 아이템의 값이 최근 하루의 2배 넘게 튀었으면 그 하루의 가운뎃값"""
    if vol is None or vol >= 20:
        return None
    day = [s[3].split(',') for s in hist if t - 26 * HOUR <= s[0] < t]
    v = [float(s[n]) for s in day if n < len(s) and s[n]]
    m = median(v) if len(v) >= 3 else 0
    return float(f'{m:.4g}') if m and not m / 2 <= price <= m * 2 else None


def build(old, hist, keys, league, got, now):
    """got: {분류: fetch 결과 또는 None}. 화폐를 못 받았으면 지난 값을 그대로 둔다."""
    if not got.get('Currency'):
        return {**old, 'c': now, 'e': 1}, hist, keys
    if old.get('l') != league:  # 새 리그면 기록도 새로 시작한다
        old, hist, keys = {}, [], []
    keys = list(keys)
    if not keys and old.get('i'):  # 번호표가 없으면 지난 시세에서 되살린다. 빈 번호는 비워 둔다
        size = max([x[0] + 1 for x in old['i']] + [len(s[3].split(',')) for s in hist[-1:]])
        keys = [None] * size
        for x in old['i']:
            keys[x[0]] = x[1:4]
    num = {tuple(k): n for n, k in enumerate(keys) if k}
    before = {}
    for x in old.get('i', []):
        before.setdefault(x[1], []).append(x)

    _, t, rates = got['Currency']
    ex, ch = rates['exalted'], rates['chaos']
    if old.get('t') and t <= old['t']:
        t = old['t']
    A, B = near(hist, t, HOUR, 2160, 7200), near(hist, t, DAY, 75600, 97200)
    A, B = [s and (s[2], s[3].split(',')) for s in (A, B)]
    items, bad = [], 0
    for kind in EXCHANGE + STASH:
        if not got.get(kind):  # 이 분류만 못 받았으면 지난 값을 쓴다
            bad = 1
            items += before.get(kind, [])
            continue
        for name, base, price, vol, d7, flow in got[kind][0]:
            k = (kind, name, base)
            if k not in num:
                num[k] = len(keys)
                keys.append(list(k))
            n, dv = num[k], k[:2] == ('Currency', 'Divine Orb')

            def change(s):
                if not s:
                    return None
                return pct(ch, s[0]) if dv else pct(price, float(s[1][n] or 0) if n < len(s[1]) else 0)
            m = usual(hist, t, n, price, vol)
            items.append([n, kind, name, base, price, vol, change(A), change(B), d7, flow] + ([None, None, m] if m else []))
    if not hist or t > hist[-1][0]:
        vals = [''] * len(keys)
        for x in items:
            vals[x[0]] = text(x[4])
        hist = hist + [[t, ex, ch, ','.join(vals)]]
    return {'l': league, 't': t, 'c': now, 'e': bad, 'ex': ex, 'ch': ch, 'i': items}, thin(hist, now), keys


def main(folder):
    def load(name, empty):
        try:
            with open(os.path.join(folder, name), encoding='utf-8') as f:
                return json.load(f)
        except FileNotFoundError:
            return empty
    old, hist, keys = load('price.json', {}), load('hist.json', []), load('keys.json', [])
    league = find_league(old)
    if not league:
        sys.exit('리그를 알 수 없음')

    def one(kind):
        try:
            return fetch(league, kind)
        except Exception as e:
            print(f'::warning::{kind} 못 받음: {e}')
    with ThreadPoolExecutor(4) as pool:
        got = dict(zip(EXCHANGE + STASH, pool.map(one, EXCHANGE + STASH)))
    price, hist, keys = build(old, hist, keys, league, got, int(time.time()))
    if not price.get('i'):
        sys.exit('쓸 시세가 하나도 없음')
    for name, v in (('price.json', price), ('hist.json', hist), ('keys.json', keys)):
        with open(os.path.join(folder, name), 'w', encoding='utf-8') as f:
            json.dump(v, f, ensure_ascii=False, separators=(',', ':'))
    print(f"{league}: {len(price['i'])}개, 기록 {len(hist)}개, 1딥 = {price['ex']}엑잘 = {price['ch']}카옷, 오류 {price['e']}")


if __name__ == '__main__':
    main(sys.argv[1])
