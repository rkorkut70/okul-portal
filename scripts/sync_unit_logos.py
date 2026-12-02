import glob
import json
import os
import shutil

PREFIX_TO_CODE = [
    ('materyal', 'MB'),
    ('mb', 'MB'),
    ('sinav', 'SB'),
    ('sınav', 'SB'),
    ('sb', 'SB'),
    ('testing', 'SB'),
    ('program', 'PB'),
    ('pb', 'PB'),
    ('cpd', 'CPD'),
    ('kab', 'KAB'),
    ('kalite', 'KAB'),
]


def sync_unit_logos():
    os.makedirs('public/unit-logos', exist_ok=True)
    files = sorted(
        glob.glob('docs/birim-logo/*.png')
        + glob.glob('docs/birim-logo/*.jpg')
        + glob.glob('docs/birim-logo/*.jpeg')
        + glob.glob('docs/birim-logo/*.webp')
        + glob.glob('docs/birim-logo/*.svg')
    )

    logos_map = {}
    for f in files:
        fname = os.path.basename(f)
        low = fname.lower()
        matched_code = None
        for prefix, code in PREFIX_TO_CODE:
            if prefix in low:
                matched_code = code
                break
        if not matched_code:
            continue

        dest = os.path.join('public/unit-logos', fname)
        shutil.copy2(f, dest)
        logos_map[matched_code] = f'./unit-logos/{fname}'

    ts_content = (
        '// Bu dosya docs/birim-logo/ dizininden scripts/sync_unit_logos.py ile otomatik üretilmiştir.\n'
        f'export const UNIT_LOGOS: Record<string, string> = {json.dumps(logos_map, ensure_ascii=False, indent=2)};\n'
    )
    with open('src/data/unitLogos.ts', 'w', encoding='utf-8') as fp:
        fp.write(ts_content)

    print(f'src/data/unitLogos.ts güncellendi: {len(logos_map)} birim logosu.')


if __name__ == '__main__':
    sync_unit_logos()
