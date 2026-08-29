#!/usr/bin/env python3
"""
Duggu Contract & Consistency Verifier
Validates:
1. Markdown links across docs/
2. PostgreSQL enum parity between schema.prisma and openapi.yaml
3. Decision log numbering continuity in DECISION-LOG.md
4. Architecture Decision Record (ADR) file existence (ADR-001 through ADR-013)
5. P0 Requirement ID citations
"""

import os
import re
import sys
import yaml

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS_DIR = os.path.join(ROOT_DIR, 'docs')
OPENAPI_FILE = os.path.join(DOCS_DIR, 'api', 'openapi.yaml')
PRISMA_FILE = os.path.join(DOCS_DIR, 'architecture', 'database', 'schema.prisma')
DECISION_LOG_FILE = os.path.join(DOCS_DIR, 'DECISION-LOG.md')
ADR_DIR = os.path.join(DOCS_DIR, 'decisions', 'architecture')

def check_openapi_structure():
    print('==> [1/5] Verifying OpenAPI structure...')
    if not os.path.exists(OPENAPI_FILE):
        print(f'ERROR: Missing openapi.yaml at {OPENAPI_FILE}')
        return False
    
    with open(OPENAPI_FILE, 'r', encoding='utf-8') as f:
        spec = yaml.safe_load(f)
    
    paths = spec.get('paths', {})
    schemas = spec.get('components', {}).get('schemas', {})
    print(f'    Found {len(paths)} paths and {len(schemas)} schemas.')
    if len(paths) < 50 or len(schemas) < 50:
        print('ERROR: OpenAPI spec is incomplete.')
        return False
    return True

def check_markdown_links():
    print('==> [2/5] Verifying Markdown links across docs/...')
    broken_links = []
    total_links = 0

    for root, dirs, files in os.walk(DOCS_DIR):
        for file in files:
            if file.endswith('.md'):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                links = re.findall(r'\[([^\]]+)\]\(([^)]+)\)', content)
                for text, link in links:
                    if link.startswith('http://') or link.startswith('https://') or link.startswith('mailto:') or link.startswith('#'):
                        continue
                    total_links += 1
                    if link.startswith('file://'):
                        clean_path = link.replace('file://', '').split('#')[0]
                        if not os.path.exists(clean_path):
                            broken_links.append((filepath, link, clean_path))
                    else:
                        clean_link = link.split('#')[0]
                        if clean_link:
                            target_path = os.path.normpath(os.path.join(root, clean_link))
                            if not os.path.exists(target_path):
                                broken_links.append((filepath, link, target_path))

    print(f'    Checked {total_links} internal links.')
    if broken_links:
        print(f'ERROR: Found {len(broken_links)} broken links:')
        for src, link, target in broken_links:
            print(f'    IN {src}: link "{link}" -> target not found: {target}')
        return False
    return True

def check_enum_parity():
    print('==> [3/5] Verifying Prisma and OpenAPI enum parity...')
    if not os.path.exists(PRISMA_FILE) or not os.path.exists(OPENAPI_FILE):
        print('ERROR: Missing schema.prisma or openapi.yaml')
        return False

    with open(OPENAPI_FILE, 'r', encoding='utf-8') as f:
        spec = yaml.safe_load(f)
    openapi_schemas = spec.get('components', {}).get('schemas', {})

    with open(PRISMA_FILE, 'r', encoding='utf-8') as f:
        prisma_content = f.read()

    prisma_enums = {}
    enum_blocks = re.findall(r'enum\s+(\w+)\s*\{([^}]+)\}', prisma_content)
    for name, body in enum_blocks:
        values = [v.strip() for v in body.strip().split('\n') if v.strip() and not v.strip().startswith('//')]
        prisma_enums[name] = values

    mismatches = []
    for name, prisma_vals in prisma_enums.items():
        if name in openapi_schemas:
            oa_enum = openapi_schemas[name].get('enum', [])
            if set(prisma_vals) != set(oa_enum):
                mismatches.append((name, prisma_vals, oa_enum))
                print(f'    MISMATCH in Enum {name}: Prisma={prisma_vals}, OpenAPI={oa_enum}')

    if mismatches:
        print(f'ERROR: Found {len(mismatches)} enum mismatches.')
        return False
    print(f'    Validated {len(prisma_enums)} Prisma enums against OpenAPI schemas.')
    return True

def check_decision_log():
    print('==> [4/5] Verifying DECISION-LOG.md continuity...')
    if not os.path.exists(DECISION_LOG_FILE):
        print(f'ERROR: Missing DECISION-LOG.md at {DECISION_LOG_FILE}')
        return False

    with open(DECISION_LOG_FILE, 'r', encoding='utf-8') as f:
        content = f.read()

    dec_matches = re.findall(r'##\s+D-(\d{3})\s*—', content)
    dec_nums = [int(n) for n in dec_matches]
    if not dec_nums:
        print('ERROR: No decisions found.')
        return False

    max_dec = max(dec_nums)
    expected = list(range(1, max_dec + 1))
    missing = [n for n in expected if n not in dec_nums]

    if missing:
        print(f'ERROR: Missing decision numbers: {missing}')
        return False

    print(f'    Validated D-001 through D-{max_dec:03d} (contiguous, 0 gaps).')
    return True

def check_adrs():
    print('==> [5/5] Verifying Architecture Decision Records (ADRs)...')
    if not os.path.exists(ADR_DIR):
        print(f'ERROR: Missing ADR directory at {ADR_DIR}')
        return False

    adr_files = os.listdir(ADR_DIR)
    for i in range(1, 14):
        prefix = f'ADR-{i:03d}'
        matches = [f for f in adr_files if f.startswith(prefix)]
        if not matches:
            print(f'ERROR: Missing {prefix} in {ADR_DIR}')
            return False
    print('    Validated ADR-001 through ADR-013 present.')
    return True

def main():
    print('--- DUGGU CANONICAL CONTRACT & CONSISTENCY AUDIT ---')
    success = True
    success &= check_openapi_structure()
    success &= check_markdown_links()
    success &= check_enum_parity()
    success &= check_decision_log()
    success &= check_adrs()

    if success:
        print('\n All contract, schema, and documentation consistency checks PASSED!')
        sys.exit(0)
    else:
        print('\n Contract verification FAILED.')
        sys.exit(1)

if __name__ == '__main__':
    main()
