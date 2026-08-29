# Task 1 Report — Semantic Presentation Content Shell

## Status

Implemented the isolated semantic content shell for presentation/index.html.

## Delivered

- Replaced the prior prototype markup with one semantic header, main landmark, footer, desktop navigation, mobile-menu hook, presentation control, and print hint.
- Added all required stable section IDs and Task 3 interaction hooks:
  - [data-ecosystem], [data-actor], #product-screen-list, #order-step-list, #failure-list, [data-faq], #presentation-mode-btn, #mobile-menu-btn, and #experience-order-btn.
- Added four labeled product previews, the ecosystem controls, customer/vendor/rider/admin screen hooks, an Admin Today KPI initial state, a 15-checkpoint order rail, seven-stage journey, capability/comparison, six failure scenarios, roadmap, V1 boundary, operating-cost split, maintenance/team/ownership, eight investment placeholders, FAQ, and closing order CTA.
- Used only repository-grounded, planned/preview-oriented claims. Commercial and ownership placeholders are explicitly marked To be finalized or Commercial confirmation required.

## Verification

- Required smoke check passed:
  - python3 -c "from html.parser import HTMLParser; HTMLParser().feed(open('presentation/index.html').read()); print('HTML parsed')"
  - Output: HTML parsed
- Focused structural check passed:
  - one h1;
  - 20 required stable IDs with no duplicates;
  - 16 fragment navigation targets, all resolving to IDs;
  - 11 ecosystem buttons;
  - 20 product-screen hooks;
  - 15 order steps;
  - four native-button FAQ controls;
  - seven Product Experience Preview disclosures.
- git diff --check passed.

## Self-review

The HTML contains no external assets and no Enatega or production-code dependency. All controls introduced by this task are native links or buttons. The prior prototype's completion/pricing claims were removed from this presentation shell.

## Handoff / concern

This task intentionally did not modify presentation/styles.css or presentation/app.js. The existing stylesheet/controller still belong to later tasks and must be aligned to the new hook contract before visual or interaction browser verification can be meaningful.

## Commit

See Git history for the commit that contains this report.

## Fix Round 1 — Tab Accessibility

Updated only presentation/index.html. Actor and product-screen tabs now each have stable IDs and aria-controls relationships to a matching role=tabpanel element. The inactive actor and screen panels carry hidden; the initially selected customer actor and serviceability screen panels remain visible. Existing section IDs and Task 3 data hooks are preserved.

Verification command:

```sh
python3 - <<'PY'
from html.parser import HTMLParser

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.nodes = []
    def handle_starttag(self, tag, attrs):
        self.nodes.append((tag, dict(attrs)))

parser = Parser()
parser.feed(open('presentation/index.html').read())
ids = {attrs['id']: attrs for _, attrs in parser.nodes if 'id' in attrs}
tabs = [attrs for _, attrs in parser.nodes if attrs.get('role') == 'tab']
panels = [attrs for _, attrs in parser.nodes if attrs.get('role') == 'tabpanel']
assert len(ids) == sum('id' in attrs for _, attrs in parser.nodes)
assert len(tabs) == len(panels) == 24
assert all(tab.get('id') and tab.get('aria-controls') in ids and ids[tab['aria-controls']].get('role') == 'tabpanel' and ids[tab['aria-controls']].get('aria-labelledby') == tab['id'] for tab in tabs)
visible = {panel['id'] for panel in panels if 'hidden' not in panel}
assert visible == {'actor-panel-customer', 'screen-panel-customer-location'}
print('HTML parsed; 24 tabs map to 24 labelled tabpanels; inactive actor and screen panels hidden; no duplicate IDs')
PY
```

Output: HTML parsed; 24 tabs map to 24 labelled tabpanels; inactive actor and screen panels hidden; no duplicate IDs

## Fix Round 2 — Admin Default and Actor Anchors

Updated only presentation/index.html. The Admin actor tab and Admin Today screen tab are the selected initial controls, and their corresponding tabpanels are the only visible product panels. Today KPIs remain in the visible Admin panel. The stable customer, vendor, rider, and admin anchor IDs now resolve to visible actor targets with data-actor-anchor values; the Vendor, Rider, and Admin tabpanels use dedicated actor-panel-* IDs.

Verification command:

```sh
python3 - <<'PY'
from html.parser import HTMLParser

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.nodes = []
    def handle_starttag(self, tag, attrs):
        self.nodes.append((tag, dict(attrs)))

parser = Parser()
parser.feed(open('presentation/index.html').read())
ids = {attrs['id']: attrs for _, attrs in parser.nodes if 'id' in attrs}
tabs = [attrs for _, attrs in parser.nodes if attrs.get('role') == 'tab']
panels = [attrs for _, attrs in parser.nodes if attrs.get('role') == 'tabpanel']
assert len(ids) == sum('id' in attrs for _, attrs in parser.nodes)
assert len(tabs) == len(panels) == 24
assert all(tab.get('id') and tab.get('aria-controls') in ids and ids[tab['aria-controls']].get('role') == 'tabpanel' and ids[tab['aria-controls']].get('aria-labelledby') == tab['id'] for tab in tabs)
assert {tab['id'] for tab in tabs if tab.get('aria-selected') == 'true'} == {'actor-tab-admin', 'screen-tab-admin-today'}
visible = {panel['id'] for panel in panels if 'hidden' not in panel}
assert visible == {'actor-panel-admin', 'screen-panel-admin-today'}
assert all(actor in ids and ids[actor].get('data-actor-anchor') == actor and 'hidden' not in ids[actor] for actor in ('customer', 'vendor', 'rider', 'admin'))
assert all(label in open('presentation/index.html').read() for label in ('Orders', 'GMV', 'Active vendors', 'Active riders', 'Deliveries', 'Failed / cancelled orders', 'Open support tickets'))
print('HTML parsed; Admin Today is the visible initial panel; four actor anchors are visible; 24 tab mappings and IDs are unique')
PY
```

Output: HTML parsed; Admin Today is the visible initial panel; four actor anchors are visible; 24 tab mappings and IDs are unique
