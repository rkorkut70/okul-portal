import glob
import json
import os
import re
import docx

MONTHS_TR = {
    'ocak': '01',
    'şubat': '02',
    'subat': '02',
    'mart': '03',
    'nisan': '04',
    'mayıs': '05',
    'mayis': '05',
    'haziran': '06',
    'temmuz': '07',
    'ağustos': '08',
    'agustos': '08',
    'eylül': '09',
    'eylul': '09',
    'ekim': '10',
    'kasım': '11',
    'kasim': '11',
    'aralık': '12',
    'aralik': '12',
}

SINGLE_DATE_RE = re.compile(r'(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)(?:\s+(\d{4}))?')
RANGE_DATE_RE = re.compile(r'(\d{1,2})\s*-\s*(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)(?:\s+(\d{4}))?')


def infer_year(month_num: str) -> str:
    # 2026-2027 Güz Yarıyılı: Eylül-Aralık 2026, Ocak-Şubat 2027
    return '2026' if int(month_num) >= 8 else '2027'


def extract_iso_dates(text: str):
    dates = []
    # Önce aralıkları (ör. 14-18 Aralık veya 11-15 Ocak 2027) kontrol et
    for m in RANGE_DATE_RE.finditer(text):
        d1, d2, mon_str, yr = m.groups()
        m_num = MONTHS_TR.get(mon_str.lower())
        if m_num:
            y = yr or infer_year(m_num)
            dates.append(f'{y}-{m_num}-{int(d1):02d}')
            dates.append(f'{y}-{m_num}-{int(d2):02d}')

    for m in SINGLE_DATE_RE.finditer(text):
        d, mon_str, yr = m.groups()
        m_num = MONTHS_TR.get(mon_str.lower())
        if m_num:
            y = yr or infer_year(m_num)
            dates.append(f'{y}-{m_num}-{int(d):02d}')

    return sorted(set(dates))


def classify_exam_category(title: str) -> str:
    low = title.lower()
    if 'ydys' in low or 'proficiency' in low:
        return 'YDYS'
    if 'quiz' in low:
        return 'Quiz'
    if 'ara sınav' in low or 'midterm' in low:
        return 'Ara Sınav'
    return 'Proje / Ödev'


def merge_table_rows(table):
    merged = []
    for ri, row in enumerate(table.rows):
        cells = [' '.join(c.text.split()) for c in row.cells]
        if ri == 0 and any('sınav' in c.lower() for c in cells):
            continue
        if len(cells) < 2:
            title = cells[0] if cells else ''
            detail = ''
        else:
            title = cells[0]
            detail = cells[1]

        if not title and not detail:
            continue

        if merged and merged[-1]['title'] == title:
            if detail and detail not in merged[-1]['details']:
                merged[-1]['details'].append(detail)
        else:
            merged.append({
                'title': title,
                'details': [detail] if detail else [],
            })
    return merged


def sync_exam_schedules():
    files = sorted(glob.glob('docs/Sinav takvimi/*.docx'))
    items = []
    idx = 1

    for f in files:
        fname = os.path.basename(f)
        doc = docx.Document(f)

        if 'Almanca' in fname:
            # Table 0 & Table 1 -> Almanca Tüm Şubeler (AHS 101-103)
            configs = [
                (0, 'Almanca', 'Tüm Şubeler', 'Almanca Hazırlık (AHS 101–103)', 'AHS 101–103'),
                (1, 'Almanca', 'Tüm Şubeler', 'Almanca Hazırlık (AHS 101–103)', 'AHS 101–103'),
            ]
        elif 'Fransızca' in fname:
            # Table 0 & 1 -> Alt Kur (FHS 102-103), Table 2 & 3 -> Üst Kur (FHS 101)
            configs = [
                (0, 'Fransızca', 'Alt Kur', 'Fransızca Alt Kur (FHS 102–103)', 'FHS 102–103'),
                (1, 'Fransızca', 'Alt Kur', 'Fransızca Alt Kur (FHS 102–103)', 'FHS 102–103'),
                (2, 'Fransızca', 'Üst Kur', 'Fransızca Üst Kur (FHS 101)', 'FHS 101'),
                (3, 'Fransızca', 'Üst Kur', 'Fransızca Üst Kur (FHS 101)', 'FHS 101'),
            ]
        elif 'İngilizce' in fname and 'Alt Kur' in fname:
            configs = [
                (0, 'İngilizce', 'Alt Kur', 'İngilizce Alt Kur (İHS 112–117)', 'İHS 112–117'),
                (1, 'İngilizce', 'Alt Kur', 'İngilizce Alt Kur (İHS 112–117)', 'İHS 112–117'),
            ]
        elif 'İngilizce' in fname and 'Üst Kur' in fname:
            configs = [
                (0, 'İngilizce', 'Üst Kur', 'İngilizce Üst Kur (İHS 101–111)', 'İHS 101–111'),
                (1, 'İngilizce', 'Üst Kur', 'İngilizce Üst Kur (İHS 101–111)', 'İHS 101–111'),
            ]
        else:
            continue

        for t_idx, lang, level, group_label, branches in configs:
            if t_idx >= len(doc.tables):
                continue
            for entry in merge_table_rows(doc.tables[t_idx]):
                date_text = ' • '.join(entry['details']).strip()
                if not date_text:
                    continue
                iso_dates = extract_iso_dates(date_text)
                sort_date = iso_dates[0] if iso_dates else '2027-01-31'
                end_date = iso_dates[-1] if iso_dates else sort_date

                items.append({
                    'id': f'exam-{idx}',
                    'language': lang,
                    'level': level,
                    'groupLabel': group_label,
                    'category': classify_exam_category(entry['title']),
                    'title': entry['title'],
                    'dateText': date_text,
                    'sortDate': sort_date,
                    'endDate': end_date,
                    'branches': branches,
                })
                idx += 1

    items.sort(key=lambda x: (x['sortDate'], x['language'], x['level'], x['title']))

    ts_content = (
        '// Bu dosya docs/Sinav takvimi/*.docx dosyalarından scripts/sync_exam_schedules.py ile otomatik üretilmiştir.\n'
        'export interface ExamScheduleItem {\n'
        '  id: string;\n'
        "  language: 'İngilizce' | 'Fransızca' | 'Almanca';\n"
        "  level: 'Alt Kur' | 'Üst Kur' | 'Tüm Şubeler';\n"
        '  groupLabel: string;\n'
        "  category: 'Quiz' | 'Ara Sınav' | 'YDYS' | 'Proje / Ödev';\n"
        '  title: string;\n'
        '  dateText: string;\n'
        '  sortDate: string;\n'
        '  endDate: string;\n'
        '  branches: string;\n'
        '}\n\n'
        f'export const EXAM_SCHEDULE_ITEMS: ExamScheduleItem[] = {json.dumps(items, ensure_ascii=False, indent=2)};\n'
    )

    with open('src/data/examScheduleData.ts', 'w', encoding='utf-8') as fp:
        fp.write(ts_content)

    print(f'src/data/examScheduleData.ts güncellendi: {len(items)} sınav kaydı.')


if __name__ == '__main__':
    sync_exam_schedules()
