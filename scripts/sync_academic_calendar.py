import glob
import json
import re
from pypdf import PdfReader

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

DATE_PATTERN = re.compile(r'(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+(\d{4})')


def parse_tr_date(day_str: str, month_str: str, year_str: str) -> str:
    m = MONTHS_TR.get(month_str.lower())
    if not m:
        return ''
    return f'{year_str}-{m}-{int(day_str):02d}'


def classify_category(title: str) -> str:
    low = title.lower()
    if 'sınav' in low or 'yeterlik' in low or 'yeterlilik' in low or 'seviye belirleme' in low:
        return 'Sınavlar'
    if 'başvuru' in low or 'kayıt' in low or 'yatay geçiş' in low:
        return 'Kayıt & Harç'
    if 'ders' in low:
        return 'Ders Dönemi'
    return 'Ders Dönemi'


def sync_academic_calendar():
    pdfs = sorted(glob.glob('docs/akademik_takvim/*.pdf'))
    if not pdfs:
        print('docs/akademik_takvim/ altında PDF bulunamadı.')
        return

    pdf_path = pdfs[0]
    reader = PdfReader(pdf_path)

    target_text = ''
    for page in reader.pages:
        txt = page.extract_text() or ''
        if 'YABANCI DİLLER YÜKSEKOKULU' in txt.upper():
            target_text = txt
            break

    if not target_text:
        print('PDF içinde Yabancı Diller Yüksekokulu Akademik Takvimi sayfası bulunamadı.')
        return

    lines = [re.sub(r'\s+', ' ', ln).strip() for ln in target_text.splitlines() if ln.strip()]
    events = []
    current_term = '2026-2027 Güz'
    pending_title = []
    idx = 1

    for ln in lines:
        upper = ln.upper()
        if any(
            skip in upper
            for skip in (
                'AYDIN ADNAN MENDERES',
                'EĞİTİM-ÖĞRETİM YILI',
                'YABANCI DİLLER YÜKSEKOKULU',
                'AKADEMİK TAKVİMİ',
                'BAŞLAMA TARİHİ',
                'HAZIRLIK PROGRAMI',
            )
        ):
            continue
        if 'GÜZ YARIYILI' in upper:
            current_term = '2026-2027 Güz'
            pending_title = []
            continue
        if 'BAHAR YARIYILI' in upper:
            current_term = '2026-2027 Bahar'
            pending_title = []
            continue

        matches = list(DATE_PATTERN.finditer(ln))
        if not matches:
            pending_title.append(ln)
            continue

        first_match = matches[0]
        title_part = ln[: first_match.start()].strip()
        full_title = ' '.join(pending_title + ([title_part] if title_part else [])).strip()
        pending_title = []

        if not full_title:
            continue

        start_iso = parse_tr_date(*first_match.groups())
        end_iso = parse_tr_date(*matches[1].groups()) if len(matches) > 1 else None
        if not start_iso:
            continue

        cat = classify_category(full_title)
        is_important = any(k in full_title.lower() for k in ('derslere başlama', 'seviye belirleme', 'yeterlik', 'yılsonu'))

        ev = {
            'id': f'cal-ydyo-{idx}',
            'title': full_title,
            'startDate': start_iso,
            'category': cat,
            'term': current_term,
            'isImportant': is_important,
        }
        if end_iso:
            ev['endDate'] = end_iso
        events.append(ev)
        idx += 1

    ts_content = (
        f'// Bu dosya {pdf_path} dosyasından scripts/sync_academic_calendar.py ile otomatik üretilmiştir.\n'
        "import type { CalendarEvent } from '../types';\n\n"
        f'export const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = {json.dumps(events, ensure_ascii=False, indent=2)};\n'
    )

    with open('src/data/academicCalendarData.ts', 'w', encoding='utf-8') as fp:
        fp.write(ts_content)

    print(f'src/data/academicCalendarData.ts güncellendi: {len(events)} takvim kaydı ({pdf_path}).')


if __name__ == '__main__':
    sync_academic_calendar()
