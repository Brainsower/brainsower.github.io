#!/usr/bin/env python3
"""Checks every price shown on the site against the live Apify Store (public API, no token).

Run from the repo root. Exit 1 and list the differences if anything does not match.
With --update, writes today's date (UTC) to _data/prices.yml, ONLY when every check passed:
that date is the one shown as "prices last checked" on the site. Never edit it by hand.

Checked: price amounts of each public Actor in _data/products.yml, the pricing table of
its /actors/ page (amount and event name), the rows of the /about/ table and the
"- **$X per ...**" bullets of its tutorials."""
import datetime, glob, json, re, sys, time, urllib.error, urllib.request
import yaml

USER = 'brainsower'
API = 'https://api.apify.com/v2/acts/{}~{}'
AMOUNT = re.compile(r'\$(\d*\.\d+)')
TABLE_ROW = re.compile(r'^\|\s*\$(\d*\.\d+)\s*\|.*\|\s*`([a-z0-9-]+)`\s*\|\s*$', re.M)
BULLET = re.compile(r'^- \*\*\$(\d*\.\d+) per', re.M)


def front_matter(path):
    m = re.match(r'---\n(.*?)\n---\n(.*)', open(path).read(), re.S)
    return yaml.safe_load(m.group(1)), m.group(2)


def live_prices(apify_id):
    """Event name -> price in USD, from the pricing in force now on the Apify Store."""
    for attempt in range(3):
        try:
            req = urllib.request.Request(API.format(USER, apify_id), headers={'User-Agent': 'brainsower-tools-price-check'})
            data = json.load(urllib.request.urlopen(req, timeout=30))['data']
            break
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None, 'not found or not public on Apify'
            if attempt == 2:
                raise
        except urllib.error.URLError:
            if attempt == 2:
                raise
        time.sleep(5)
    if not data.get('isPublic'):
        return None, 'not public on Apify'
    now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S')
    infos = sorted((i for i in data.get('pricingInfos', []) if i.get('startedAt', '') <= now), key=lambda i: i['startedAt'])
    if not infos or infos[-1].get('pricingModel') != 'PAY_PER_EVENT':
        return None, 'no pay-per-event pricing in force'
    events = infos[-1]['pricingPerEvent']['actorChargeEvents']
    upcoming = [i for i in data.get('pricingInfos', []) if i.get('startedAt', '') > now]
    note = f"price change scheduled on Apify for {upcoming[0]['startedAt'][:10]}" if upcoming else None
    return {k: float(v['eventPriceUsd'] if 'eventPriceUsd' in v else v['eventTieredPricingUsd']['FREE']['tieredEventPriceUsd']) for k, v in events.items()}, note  # tiered events: FREE-plan price is the one shown


def main():
    errors, notes = [], []
    products = yaml.safe_load(open('_data/products.yml'))
    by_name = {p['name']: p for p in products}
    live = {}
    for p in products:
        if p.get('public') is False:
            continue
        events, note = live_prices(p['apify_id'])
        if events is None:
            errors.append(f"{p['apify_id']}: {note}")
            continue
        if note:
            notes.append(f"{p['apify_id']}: {note}")
        live[p['slug']] = events
        amounts = set(events.values())
        for a in AMOUNT.findall(p['price']):
            if float(a) not in amounts:
                errors.append(f"_data/products.yml {p['slug']}: ${a} is not an Apify price {sorted(amounts)}")
        if float(p['price_value']) not in amounts:
            errors.append(f"_data/products.yml {p['slug']}: price_value {p['price_value']} is not an Apify price")
        page = p['actor'].strip('/') + '.md'
        rows = TABLE_ROW.findall(front_matter(page)[1])
        if not rows:
            errors.append(f"{page}: no pricing table row with an event name")
        for a, ev in rows:
            if ev not in events:
                errors.append(f"{page}: event `{ev}` does not exist on Apify")
            elif float(a) != events[ev]:
                errors.append(f"{page}: `{ev}` shown ${a}, Apify ${events[ev]}")

    about = front_matter('about.md')[1]
    for line in about.splitlines():
        cells = [c.strip() for c in line.strip('|').split('|')]
        if len(cells) == 2 and cells[0] in by_name:
            p = by_name[cells[0]]
            if p['slug'] not in live:
                continue
            for a in AMOUNT.findall(cells[1]):
                if float(a) not in live[p['slug']].values():
                    errors.append(f"about.md {cells[0]}: ${a} is not an Apify price")

    for path in sorted(glob.glob('tutorials/*.md')):
        fm, body = front_matter(path)
        if fm.get('published') is False or fm.get('product') not in live:
            continue
        for a in BULLET.findall(body):
            if float(a) not in live[fm['product']].values():
                errors.append(f"{path}: ${a} is not an Apify price of {fm['product']}")

    for n in notes:
        print('NOTE', n)
    if errors:
        print('PRICE CHECK FAILED, date not updated:')
        for e in errors:
            print(' -', e)
        sys.exit(1)
    print(f'OK: {len(live)} public Actors, every price on the site matches the Apify Store')
    if '--update' in sys.argv:
        today = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d')
        open('_data/prices.yml', 'w').write(
            '# Date of the last successful price check against the Apify Store.\n'
            '# Written by scripts/check-prices.py --update, only when every price matches. Do not edit by hand.\n'
            f'checked_on: "{today}"\n')
        print('checked_on =', today)


if __name__ == '__main__':
    main()
