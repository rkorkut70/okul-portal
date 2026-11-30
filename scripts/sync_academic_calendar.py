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
    if 'tatil' in low or 'bayram' in low or 'yılbaşı' in low:
        return 'Resmi Tatil'
    return 'Ders Dönemi'


def extract_ydyo_events(target_text: str):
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
        is_important = any(
            k in full_title.lower() for k in ('derslere başlama', 'seviye belirleme', 'yeterlik', 'yılsonu')
        )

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

    return events


def extract_page_rows(page_text: str):
    lines = [re.sub(r'\s+', ' ', ln).strip() for ln in page_text.splitlines() if ln.strip()]
    rows = []
    current_group = 'Genel'
    pending = []

    for ln in lines:
        upper = ln.upper()
        if any(
            skip in upper
            for skip in (
                'AYDIN ADNAN MENDERES',
                '2026-2027 EĞİTİM-ÖĞRETİM YILI',
                'BAŞLAMA TARİHİ BİTİŞ TARİHİ',
                'AKADEMİK TAKVİMİ',
                'RESMİ TATİLLER',
            )
        ) or upper == 'TARİH':
            continue

        if upper in ('GÜZ YARIYILI', 'BAHAR YARIYILI', 'ERKEN BAŞVURU', 'EK SINAV', '1. 2. VE 3. SINIFLAR'):
            current_group = ln
            pending = []
            continue

        # Tarih veya sayı içeren satırları yakala
        date_matches = list(DATE_PATTERN.finditer(ln))
        holiday_match = re.search(r'(\d{1,2}(?:\s*-\s*\d{1,2})+\s+[A-Za-zÇĞİÖŞÜçğıöşü]+\s+\d{4})', ln)

        if date_matches:
            first = date_matches[0]
            label = ' '.join(pending + ([ln[: first.start()].strip()] if ln[: first.start()].strip() else [])).strip()
            pending = []
            dates = ' — '.join(m.group(0) for m in date_matches)
            tail = ln[date_matches[-1].end():].strip()
            if tail and not label:
                label = tail
            if label:
                rows.append({'group': current_group, 'title': label, 'dateText': dates})
        elif holiday_match:
            label = ' '.join(pending + ([ln[: holiday_match.start()].strip()] if ln[: holiday_match.start()].strip() else [])).strip()
            pending = []
            if label:
                rows.append({'group': current_group, 'title': label, 'dateText': holiday_match.group(1)})
        else:
            # Bazı satırlar (ör. "Tek Ders Sınavı Birim Yönetim Kurulu tarafından belirlenir.") tek satır bilgi içerir
            if any(k in ln.lower() for k in ('belirlenir', 'ilan edilir', 'geçerlidir')):
                if pending:
                    rows.append({'group': current_group, 'title': ' '.join(pending), 'dateText': ln})
                    pending = []
                else:
                    rows.append({'group': current_group, 'title': ln, 'dateText': '-'})
            else:
                pending.append(ln)

    return rows


def sync_academic_calendar():
    pdfs = sorted(glob.glob('docs/akademik_takvim/*.pdf'))
    if not pdfs:
        print('docs/akademik_takvim/ altında PDF bulunamadı.')
        return

    pdf_path = pdfs[0]
    reader = PdfReader(pdf_path)

    ydyo_events = []
    other_sections = []

    page_specs = [
        (1, 'genel', 'Genel Akademik Takvim (Önlisans & Lisans)', '2. Sayfa — Üniversite Geneli'),
        (2, 'tip', 'Tıp Fakültesi', '3. Sayfa'),
        (3, 'dis', 'Diş Hekimliği Fakültesi', '4. Sayfa'),
        (4, 'spor-turizm', 'Spor Bilimleri & Turizm Birimleri', '5. Sayfa'),
        (6, 'tomer', 'TÖMER (Türkçe Öğretim Merkezi)', '7. Sayfa'),
        (7, 'yatay-gecis', 'Yatay Geçiş Başvuru & Kayıtları', '8. Sayfa'),
        (8, 'lisansustu', 'Lisansüstü Eğitim Öğretimi', '9–10. Sayfa'),
        (10, 'ek-sinav', 'Ek Sınav Takvimi', '11. Sayfa'),
        (11, 'resmi-tatiller', 'Resmi Tatiller', '12. Sayfa'),
    ]

    if len(reader.pages) > 5:
        ydyo_events = extract_ydyo_events(reader.pages[5].extract_text() or '')

    for page_idx, sec_id, sec_title, sec_subtitle in page_specs:
        if page_idx >= len(reader.pages):
            continue
        text = reader.pages[page_idx].extract_text() or ''
        if sec_id == 'lisansustu' and len(reader.pages) > 9:
            text += '\n' + (reader.pages[9].extract_text() or '')
        rows = extract_page_rows(text)
        if rows:
            other_sections.append({
                'id': sec_id,
                'title': sec_title,
                'subtitle': sec_subtitle,
                'rows': rows,
            })

    ts_content = (
        f'// Bu dosya {pdf_path} dosyasından scripts/sync_academic_calendar.py ile otomatik üretilmiştir.\n'
        "import type { CalendarEvent } from '../types';\n\n"
        'export interface UniversityCalendarRow {\n'
        '  group: string;\n'
        '  title: string;\n'
        '  dateText: string;\n'
        '}\n\n'
        'export interface UniversityCalendarSection {\n'
        '  id: string;\n'
        '  title: string;\n'
        '  subtitle: string;\n'
        '  rows: UniversityCalendarRow[];\n'
        '}\n\n'
        f'export const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = {json.dumps(ydyo_events, ensure_ascii=False, indent=2)};\n\n'
        f'export const UNIVERSITY_CALENDAR_SECTIONS: UniversityCalendarSection[] = {json.dumps(other_sections, ensure_ascii=False, indent=2)};\n'
    )

    with open('src/data/academicCalendarData.ts', 'w', encoding='utf-8') as fp:
        fp.write(ts_content)

    print(
        f'src/data/academicCalendarData.ts güncellendi: {len(ydyo_events)} YDYO kaydı, '
        f'{len(other_sections)} üniversite/birim bölümü.'
    )


if __name__ == '__main__':
    sync_academic_calendar()
