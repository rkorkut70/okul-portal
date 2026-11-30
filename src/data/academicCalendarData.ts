// Bu dosya docs/akademik_takvim\2026-27 Akademik Takvim.pdf dosyasından scripts/sync_academic_calendar.py ile otomatik üretilmiştir.
import type { CalendarEvent } from '../types';

export interface UniversityCalendarRow {
  group: string;
  title: string;
  dateText: string;
}

export interface UniversityCalendarSection {
  id: string;
  title: string;
  subtitle: string;
  rows: UniversityCalendarRow[];
}

export const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    "id": "cal-ydyo-1",
    "title": "Zorunlu Hazırlık Sınıfı Olan Programlara Yatay Geçiş İçin Yabancı Dil Yeterlilik Sınavı Başvurusu",
    "startDate": "2026-07-27",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": false,
    "endDate": "2026-07-28"
  },
  {
    "id": "cal-ydyo-2",
    "title": "Zorunlu Hazırlık Sınıfı Olan Programlara Yatay Geçiş İçin Yabancı Dil Yeterlilik Sınavı",
    "startDate": "2026-07-30",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": false
  },
  {
    "id": "cal-ydyo-3",
    "title": "Lisansüstü Programlar İçin Yabancı Dil Yeterlik Sınavı Başvurusu",
    "startDate": "2026-08-17",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true,
    "endDate": "2026-08-24"
  },
  {
    "id": "cal-ydyo-4",
    "title": "Lisansüstü Programlar İçin Yabancı Dil Yeterlik Sınavı",
    "startDate": "2026-08-28",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-5",
    "title": "Seviye Belirleme Sınavı",
    "startDate": "2026-09-21",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-6",
    "title": "Eğitim-Öğretim Yılı Başlangıcı Yabancı Dil Yeterlik Yazılı Sınavı",
    "startDate": "2026-09-23",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-7",
    "title": "Eğitim-Öğretim Yılı Başlangıcı Yabancı Dil Yeterlik Konuşma Sınavı",
    "startDate": "2026-09-24",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-8",
    "title": "Derslere Başlama / Bitiş",
    "startDate": "2026-09-28",
    "category": "Ders Dönemi",
    "term": "2026-2027 Güz",
    "isImportant": true,
    "endDate": "2027-01-15"
  },
  {
    "id": "cal-ydyo-9",
    "title": "Yarıyıl Sonu Yabancı Dil Yeterlik Sınavı Başvurusu",
    "startDate": "2027-01-11",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true,
    "endDate": "2027-01-15"
  },
  {
    "id": "cal-ydyo-10",
    "title": "Yarıyıl Sonu Yabancı Dil Yeterlik Sınavı",
    "startDate": "2027-01-19",
    "category": "Sınavlar",
    "term": "2026-2027 Güz",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-11",
    "title": "Lisansüstü Programlar İçin Yabancı Dil Yeterlik Sınavı Başvurusu",
    "startDate": "2027-01-04",
    "category": "Sınavlar",
    "term": "2026-2027 Bahar",
    "isImportant": true,
    "endDate": "2027-01-11"
  },
  {
    "id": "cal-ydyo-12",
    "title": "Lisansüstü Programlar İçin Yabancı Dil Yeterlik Sınavı",
    "startDate": "2027-01-15",
    "category": "Sınavlar",
    "term": "2026-2027 Bahar",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-13",
    "title": "Derslere Başlama / Bitiş",
    "startDate": "2027-02-08",
    "category": "Ders Dönemi",
    "term": "2026-2027 Bahar",
    "isImportant": true,
    "endDate": "2027-06-04"
  },
  {
    "id": "cal-ydyo-14",
    "title": "Yılsonu Yazılı Sınavı",
    "startDate": "2027-06-09",
    "category": "Sınavlar",
    "term": "2026-2027 Bahar",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-15",
    "title": "Yılsonu Konuşma Sınavı",
    "startDate": "2027-06-10",
    "category": "Sınavlar",
    "term": "2026-2027 Bahar",
    "isImportant": true
  },
  {
    "id": "cal-ydyo-16",
    "title": "Yarıyıl Sonu Yabancı Dil Yeterlik Sınavı",
    "startDate": "2027-06-21",
    "category": "Sınavlar",
    "term": "2026-2027 Bahar",
    "isImportant": true
  }
];

export const UNIVERSITY_CALENDAR_SECTIONS: UniversityCalendarSection[] = [
  {
    "id": "genel",
    "title": "Genel Akademik Takvim (Önlisans & Lisans)",
    "subtitle": "2. Sayfa — Üniversite Geneli",
    "rows": [
      {
        "group": "GÜZ YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Danışman Görüşü Verme",
        "dateText": "14 Eylül 2026 — 05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Kontenjanlarının ÖİDB’na Bildirilmesi",
        "dateText": "10 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurusu",
        "dateText": "31 Ağustos 2026 — 04 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının Değerlendirilmesi",
        "dateText": "07 Eylül 2026 — 08 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının İlanı",
        "dateText": "09 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Kayıtları",
        "dateText": "10 Eylül 2026 — 11 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "28 Eylül 2026 — 10 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "28 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Teslim Tarihi",
        "dateText": "11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınav Sonuçlarının İlanı",
        "dateText": "11 Ocak 2027 — 29 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Değerlendirme Sonuçlarının İlanı",
        "dateText": "11 Ocak 2027 — 29 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "25 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı Sonuçlarının İlanı (Son Tarih)",
        "dateText": "07 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınav Başvurusu",
        "dateText": "08 Şubat 2027 — 12 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınavı Birim Yönetim Kurulu tarafından belirlenir.",
        "dateText": "-"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınavı Sonuç İlanı Sınavın yapıldığı tarihi takip eden 3 (Üç) gün içinde ilan edilir.",
        "dateText": "-"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Danışman Görüşü Verme",
        "dateText": "01 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Kontenjanlarının ÖİDB’na Bildirilmesi",
        "dateText": "15 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurusu",
        "dateText": "01 Şubat 2027 — 05 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının Değerlendirilmesi",
        "dateText": "08 Şubat 2027 — 09 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının İlanı",
        "dateText": "10 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Kayıtları",
        "dateText": "11 Şubat 2027 — 12 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "08 Şubat 2027 — 06 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "08 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "07 Haziran 2027 — 20 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Teslim Tarihi",
        "dateText": "07 Haziran 2027 — 20 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınav Sonuçlarının İlanı",
        "dateText": "07 Haziran 2027 — 25 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Değerlendirme Sonuçlarının İlanı",
        "dateText": "07 Haziran 2027 — 25 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "21 Haziran 2027 — 27 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı Sonuçlarının İlanı (Son Tarih)",
        "dateText": "04 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınav Başvurusu",
        "dateText": "05 Temmuz 2027 — 09 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı Birim Yönetim Kurulu tarafından belirlenir.",
        "dateText": "-"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı Sonuç İlanı Sınavın yapıldığı tarihi takip eden 3 (Üç) gün içinde ilan edilir.",
        "dateText": "-"
      }
    ]
  },
  {
    "id": "tip",
    "title": "Tıp Fakültesi",
    "subtitle": "3. Sayfa",
    "rows": [
      {
        "group": "Genel",
        "title": "TIP FAKÜLTESİ 1.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma (",
        "dateText": "07 Eylül 2026 — 20 Eylül 2026 — 18 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "21 Eylül 2026 — 15 Ocak 2027 — 01 Şubat 2027 — 06 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "21 Eylül 2026 — 28 Eylül 2026 — 01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "Genel",
        "title": "Dönem Sonu Sınavı",
        "dateText": "18 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Bütünleme Sınavı",
        "dateText": "02 Temmuz 2027"
      },
      {
        "group": "Genel",
        "title": "2.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma",
        "dateText": "24 Ağustos 2026 — 06 Eylül 2026 — 11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "07 Eylül 2026 — 10 Ocak 2027 — 25 Ocak 2027 — 13 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "07 Eylül 2026 — 14 Eylül 2026 — 25 Ocak 2027 — 01 Şubat 2027"
      },
      {
        "group": "Genel",
        "title": "Dönem Sonu Sınavı",
        "dateText": "25 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Bütünleme Sınavı",
        "dateText": "09 Temmuz 2027"
      },
      {
        "group": "Genel",
        "title": "3.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma",
        "dateText": "24 Ağustos 2026 — 06 Eylül 2026 — 11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "07 Eylül 2026 — 10 Ocak 2027 — 25 Ocak 2027 — 06 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "07 Eylül 2026 — 14 Eylül 2026 — 25 Ocak 2027 — 01 Şubat 2027"
      },
      {
        "group": "Genel",
        "title": "Dönem Sonu Sınavı",
        "dateText": "17 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Bütünleme Sınavı",
        "dateText": "01 Temmuz 2027"
      },
      {
        "group": "Genel",
        "title": "4.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma",
        "dateText": "10 Ağustos 2026 — 23 Ağustos 2026 — 21 Aralık 2026 — 03 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Başlama Tarihi Bitiş Tarihi Derslere Başlama / Bitiş",
        "dateText": "24 Ağustos 2026 — 13 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "24 Ağustos 2026 — 31 Ağustos 2026 — 04 Ocak 2027 — 10 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Bütünleme Sınavı",
        "dateText": "28 Haziran 2027 — 09 Temmuz 2027"
      },
      {
        "group": "Genel",
        "title": "5.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma",
        "dateText": "10 Ağustos 2026 — 23 Ağustos 2026 — 21 Aralık 2026 — 03 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "24 Ağustos 2026 — 27 Aralık 2026 — 04 Ocak 2027 — 16 Mayıs 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "24 Ağustos 2026 — 31 Ağustos 2026 — 04 Ocak 2027 — 10 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Başlama Tarihi Bitiş Tarihi Bütünleme Sınavı",
        "dateText": "31 Mayıs 2027 — 11 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": ", 6.SINIFLAR GÜZ DÖNEMİ BAHAR DÖNEMİ Başlama Tarihi Bitiş Tarihi Başlama Tarihi Bitiş Tarihi Ders Kaydı / Katkı Payı-Öğrenim Ücreti Yatırma",
        "dateText": "20 Haziran 2026 — 31 Haziran 2026 — 21 Aralık 2026 — 03 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Başlama Tarihi Bitiş Tarihi Derslere Başlama / Bitiş",
        "dateText": "01 Temmuz 2026 — 30 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Ders Ekleme / Silme",
        "dateText": "01 Temmuz 2026 — 09 Temmuz 2026 — 04 Ocak 2027 — 10 Ocak 2027"
      }
    ]
  },
  {
    "id": "dis",
    "title": "Diş Hekimliği Fakültesi",
    "subtitle": "4. Sayfa",
    "rows": [
      {
        "group": "GÜZ YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Danışman Oluru Verme",
        "dateText": "14 Eylül 2026 — 05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Ekleme / Silme*",
        "dateText": "28 Eylül 2026 — 05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Derslere Başlama / Bitiş**",
        "dateText": "28 Eylül 2026 — 10 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ara Dönem Sınavı",
        "dateText": "16 Kasım 2026 — 29 Kasım 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "25 Ocak 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Danışman Oluru Verme",
        "dateText": "01 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Ekleme / Silme*",
        "dateText": "08 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Derslere Başlama / Bitiş**",
        "dateText": "08 Şubat 2027 — 06 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ara Dönem Sınavı",
        "dateText": "12 Nisan 2027 — 25 Nisan 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "07 Haziran 2027 — 20 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "21 Haziran 2027 — 04 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınav Başvurusu",
        "dateText": "12 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı***",
        "dateText": "16 Temmuz 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "10 Ağustos 2026 — 12 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "10 Ağustos 2026 — 12 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Danışman Oluru Verme",
        "dateText": "10 Ağustos 2026 — 21 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Ekleme / Silme*",
        "dateText": "13 Ağustos 2026 — 21 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "21 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Derslere Başlama / Bitiş **",
        "dateText": "14 Eylül 2026 — 25 Aralık 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ara Dönem Sınavı",
        "dateText": "16 Kasım 2026 — 29 Kasım 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "28 Aralık 2026 — 10 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "11 Ocak 2027 — 17 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Klinik Uygulama",
        "dateText": "17 Ağustos 2026 — 25 Aralık 2026"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Katkı Payı / Öğrenim Ücreti Yatırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "01 Şubat 2027 — 07 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Danışman Oluru Verme",
        "dateText": "01 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Ekleme / Silme*",
        "dateText": "08 Şubat 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "15 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Derslere Başlama / Bitiş**",
        "dateText": "08 Şubat 2027 — 06 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ara Dönem Sınavı",
        "dateText": "12 Nisan 2027 — 25 Nisan 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "07 Haziran 2027 — 20 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı (Teorik Dersler)",
        "dateText": "21 Haziran 2027 — 11 Temmuz 2027 — 12 Temmuz 2027 — 18 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Klinik Uygulama",
        "dateText": "11 Ocak 2027 — 04 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Klinik Uygulama Telafi Programı***",
        "dateText": "07 Haziran 2027 — 09 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınav Başvurusu",
        "dateText": "23 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı****",
        "dateText": "27 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": " *Ders kaydı yaptırma tarihleri içinde katkı payı / öğrenim ücretini yatırmayan veya en az 1 derse kayıt yaptırmamış öğrenciler, “Ders Ekleme / Silme” tarihleri içinde herhangi bir şekilde ders kaydı yapamazlar.  ** ‘Ara Dönem Sınav’ tarihlerinde teorik ders yapılmayacaktır.",
        "dateText": " *** Hangi ABD klinik telafisi yapılacağı Birim Yönetim Kurulu tarafından belirlenir."
      },
      {
        "group": "BAHAR YARIYILI",
        "title": " *** Başvuruda bulunan öğrenciler için açılacak ‘Tek Ders Sınavı’ Birim Yönetim Kurulu tarafından belirlenir.",
        "dateText": "-"
      }
    ]
  },
  {
    "id": "spor-turizm",
    "title": "Spor Bilimleri & Turizm Birimleri",
    "subtitle": "5. Sayfa",
    "rows": [
      {
        "group": "GÜZ YARIYILI",
        "title": "Katkı Payı/Öğrenim Ücreti Yatırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Danışman Görüşü Verme",
        "dateText": "14 Eylül 2026 — 05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Kontenjanlarının ÖİDB’na Bildirilmesi",
        "dateText": "10 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurusu",
        "dateText": "31 Ağustos 2026 — 04 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının Değerlendirilmesi",
        "dateText": "07 Eylül 2026 — 08 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının İlanı",
        "dateText": "09 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Çift Anadal ve Yandal Kayıtları",
        "dateText": "10 Eylül 2026 — 11 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "28 Eylül 2026 — 10 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "28 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "11 Ocak 2027 — 17 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Teslim Tarihi",
        "dateText": "11 Ocak 2027 — 17 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınav Sonuçlarının İlanı",
        "dateText": "11 Ocak 2027 — 22 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Değerlendirme Sonuçlarının İlanı",
        "dateText": "11 Ocak 2027 — 22 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "18 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı Sonuçlarının İlanı (Son Tarih)",
        "dateText": "31 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınavı Başvurusu",
        "dateText": "08 Şubat 2027 — 12 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınavı Birim Yönetim Kurulu tarafından belirlenir.",
        "dateText": "-"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tek Ders Sınavı Sonuç İlanı Sınavın yapıldığı tarihi takip eden 3 (Üç) gün içinde ilan edilir.",
        "dateText": "-"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Katkı Payı/Öğrenim Ücreti Yatırma",
        "dateText": "25 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "25 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Danışman Görüşü Verme",
        "dateText": "25 Ocak 2027 — 15 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Kontenjanlarının ÖİDB’na Bildirilmesi",
        "dateText": "11 Aralık 2026"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurusu",
        "dateText": "25 Ocak 2027 — 29 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının Değerlendirilmesi",
        "dateText": "01 Şubat 2027 — 02 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Başvurularının İlanı",
        "dateText": "03 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Çift Anadal ve Yandal Kayıtları",
        "dateText": "04 Şubat 2027 — 05 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "25 Ocak 2027 — 10 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "25 Ocak 2027 — 01 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "01 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "11 Mayıs 2027 — 15 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Teslim Tarihi",
        "dateText": "11 Mayıs 2027 — 15 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınav Sonuçlarının İlanı",
        "dateText": "11 Mayıs 2027 — 21 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem İçi Çalışma / Dönem Ödevi Değerlendirme Sonuçlarının İlanı",
        "dateText": "11 Mayıs 2027 — 15 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "24 Mayıs 2027 — 29 Mayıs 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı Sonuçlarının İlanı (Son Tarih)",
        "dateText": "13 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı Başvurusu",
        "dateText": "21 Haziran 2027 — 25 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı Birim Yönetim Kurulu tarafından belirlenir.",
        "dateText": "-"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tek Ders Sınavı Sonuç İlanı Sınavın yapıldığı tarihi takip eden 3 (Üç) gün içinde ilan edilir.",
        "dateText": "-"
      }
    ]
  },
  {
    "id": "tomer",
    "title": "TÖMER (Türkçe Öğretim Merkezi)",
    "subtitle": "7. Sayfa",
    "rows": [
      {
        "group": "Genel",
        "title": "TÖMER (TÜRKÇE ÖĞRETİMİ UYGULAMA VE ARAŞTIRMA MERKEZİ) Başlama Tarihi Bitiş Tarihi Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı Başvurusu ve Sınav Ücreti Yatırma",
        "dateText": "20 Temmuz 2026 — 11 Ağustos 2026"
      },
      {
        "group": "Genel",
        "title": "Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı (TYS2026/02)",
        "dateText": "13 Ağustos 2026"
      },
      {
        "group": "Genel",
        "title": "Lisansüstü Programlar için Türkçe Yeterlik Sınavı Başvurusu ve Sınav Ücreti Yatırma",
        "dateText": "10 Ağustos 2026 — 24 Ağustos 2026"
      },
      {
        "group": "Genel",
        "title": "Lisansüstü Programlar İçin Türkçe Yeterlik Sınavı (TYS2026/03)",
        "dateText": "27 Ağustos 2026"
      },
      {
        "group": "Genel",
        "title": "Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı Başvurusu ve Sınav Ücreti Yatırma",
        "dateText": "07 Eylül 2026 — 23 Eylül 2026"
      },
      {
        "group": "Genel",
        "title": "Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı (TYS2026/04)",
        "dateText": "24 Eylül 2026"
      },
      {
        "group": "Genel",
        "title": "Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı Başvurusu ve Sınav Ücreti Yatırma",
        "dateText": "28 Eylül 2026 — 16 Ekim 2026"
      },
      {
        "group": "Genel",
        "title": "Yabancı Uyruklu Öğrenciler İçin Türkçe Yeterlik Sınavı (TYS2026/05)",
        "dateText": "19 Ekim 2026"
      },
      {
        "group": "Genel",
        "title": "TEMEL DÜZEY A1 Düzeyi 150 Saat*",
        "dateText": "12 Ekim 2026 — 20 Kasım 2026"
      },
      {
        "group": "Genel",
        "title": "A2 Düzeyi 150 Saat*",
        "dateText": "23 Kasım 2026 — 08 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Kur Sınavı",
        "dateText": "08 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "YARIYIL TATİLİ (",
        "dateText": "11 OCAK 2027 — 24 OCAK 2027"
      },
      {
        "group": "Genel",
        "title": "Başlama Tarihi Bitiş Tarihi Bahar Yarıyılı Lisansüstü Programlar İçin Türkçe Yeterlik Sınavı Başvurusu",
        "dateText": "04 Ocak 2027 — 11 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Bahar Yarıyılı Lisansüstü Programlar İçin Türkçe Yeterlik Sınavı (TYS2027/01)",
        "dateText": "14 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "ORTA DÜZEY B1 Düzeyi 175 Saat*",
        "dateText": "25 Ocak 2027 — 05 Mart 2027"
      },
      {
        "group": "Genel",
        "title": "B2 Düzeyi 175 Saat*",
        "dateText": "15 Mart 2027 — 22 Nisan 2027"
      },
      {
        "group": "Genel",
        "title": "Kur Sınavı",
        "dateText": "22 Nisan 2027"
      },
      {
        "group": "Genel",
        "title": "İLERİ DÜZEY C1 Düzeyi 200 Saat",
        "dateText": "26 Nisan 2026 — 18 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "Akademik Türkçe Kursu **",
        "dateText": "31 Mayıs 2027 — 25 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "ATS Akademik Türkçe Sınavı",
        "dateText": "21 Haziran 2027"
      },
      {
        "group": "Genel",
        "title": "TYDS Türkçe Yeterlik ve Seviye Belirleme Sınavı (Diploma Sınavı)",
        "dateText": "28 Haziran 2027"
      }
    ]
  },
  {
    "id": "yatay-gecis",
    "title": "Yatay Geçiş Başvuru & Kayıtları",
    "subtitle": "8. Sayfa",
    "rows": [
      {
        "group": "GÜZ YARIYILI",
        "title": "Zorunlu Hazırlık Sınıfı Olan Programlara Yatay Geçiş İçin Yabancı Dil Yeterlik Sınavı Başvurusu",
        "dateText": "27 Temmuz 2026 — 28 Temmuz 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Zorunlu Hazırlık Sınıfı Olan Programlara Yatay Geçiş İçin Yabancı Dil Yeterlik Sınavı",
        "dateText": "30 Temmuz 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yatay Geçiş Başvurusu",
        "dateText": "01 Ağustos 2026 — 15 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Başvuruların Değerlendirilmesi ve İlanı",
        "dateText": "17 Ağustos 2026 — 20 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Asıl Adayların İlanı",
        "dateText": "21 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Asıl Adayların Kayıtları",
        "dateText": "24 Ağustos 2026 — 27 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yedek Adayların İlanı",
        "dateText": "28 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yedek Adayların Kayıtları",
        "dateText": "31 Ağustos 2026 — 03 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Listelerinin Öğrenci İşleri Daire Başkanlığına Bildirilmesi",
        "dateText": "09 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "BAHAR YARIYILI Yatay Geçiş Başvurusu *",
        "dateText": "25 Ocak 2027 — 07 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Başvuruların Değerlendirilmesi ve İlanı",
        "dateText": "08 Şubat 2027 — 09 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Asıl Adayların İlanı",
        "dateText": "10 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Asıl Adayların Kayıtları",
        "dateText": "11 Şubat 2027 — 12 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yedek Adayların İlanı",
        "dateText": "15 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yedek Adayların Kayıtları",
        "dateText": "16 Şubat 2027 — 17 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Listelerinin Öğrenci İşleri Daire Başkanlığına Bildirilmesi",
        "dateText": "22 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "* Bahar yarıyılında verilen tarihler, Önlisans Programlarının kurumlar arası ve kurum içi yatay geçiş işlemleri için geçerlidir.",
        "dateText": "-"
      }
    ]
  },
  {
    "id": "lisansustu",
    "title": "Lisansüstü Eğitim Öğretimi",
    "subtitle": "9–10. Sayfa",
    "rows": [
      {
        "group": "GÜZ YARIYILI",
        "title": "Yabancı Dil Yeterlik Sınavı Başvurusu",
        "dateText": "17 Ağustos 2026 — 24 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yabancı Dil Yeterlik Sınavı",
        "dateText": "28 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Türkçe Yeterlik Sınavı Başvurusu",
        "dateText": "10 Ağustos 2026 — 24 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Türkçe Yeterlik Sınavı",
        "dateText": "27 Ağustos 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Güz Yarıyılı Öğrenci Kontenjanı İlanı ve Başvurusu",
        "dateText": "24 Ağustos 2026 — 07 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yatay Geçiş Başvurusu",
        "dateText": "24 Ağustos 2026 — 07 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Güz Yarıyılı Bilimsel Değerlendirme Sınavı ve Bilimsel Değerlendirme Sınav Notlarının OBİS’e Girişi",
        "dateText": "09 Eylül 2026 — 10 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tez Konusu Önerilerinin Enstitüye Bildirilmesi (Son Tarih)",
        "dateText": "11 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Güz Yarıyılı Kesin Kayıt (Yeni kayıtlanacak öğrenciler için)",
        "dateText": "14 Eylül 2026 — 18 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Yatay Geçiş Kesin Kayıt",
        "dateText": "14 Eylül 2026 — 18 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Katkı Payı / Öğretim Ücreti Yatırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Danışman Onayı",
        "dateText": "14 Eylül 2026 — 27 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "28 Eylül 2026 — 10 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "28 Eylül 2026 — 30 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Farklı Enstitüden / Anabilim Dalından Ders Alma Başvurusu",
        "dateText": "14 Eylül 2026 — 22 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Mazeretli Ders Kaydı Başvurusu",
        "dateText": "28 Eylül 2026 — 05 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "30 Eylül 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Mazeretli Ders Kaydı",
        "dateText": "08 Ekim 2026 — 09 Ekim 2026"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Tez Savunma Sınavı",
        "dateText": "11 Ocak 2027 — 12 Şubat 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Seminer Sunumu",
        "dateText": "11 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "11 Ocak 2027 — 24 Ocak 2027"
      },
      {
        "group": "GÜZ YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "25 Ocak 2027 — 31 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Yabancı Dil Yeterlik Sınavı Başvurusu",
        "dateText": "04 Ocak 2027 — 11 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Yabancı Dil Yeterlik Sınavı",
        "dateText": "15 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Türkçe Yeterlik Sınavı Başvurusu",
        "dateText": "04 Ocak 2027 — 11 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Türkçe Yeterlik Sınavı",
        "dateText": "14 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Online Öğrenci Kontenjanı İlanı ve Başvurusu",
        "dateText": "11 Ocak 2027 — 25 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Yatay Geçiş Başvurusu",
        "dateText": "11 Ocak 2027 — 25 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bilimsel Değerlendirme Sınavı ve Bilimsel Değerlendirme Sınav Notlarının OBİS’e Girişi",
        "dateText": "27 Ocak 2027 — 28 Ocak 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tez Konusu Önerilerinin Enstitüye Bildirilmesi (Son Tarih)",
        "dateText": "09 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kesin Kayıt (Yeni kayıtlanacak öğrenciler için)",
        "dateText": "01 Şubat 2027 — 05 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Yatay Geçiş Kesin Kayıt",
        "dateText": "01 Şubat 2027 — 05 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Katkı Payı / Öğretim Ücreti Yatırma",
        "dateText": "01 Şubat 2027 — 14 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Kaydı Yaptırma",
        "dateText": "01 Şubat 2027 — 14 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Danışman Onayı",
        "dateText": "01 Şubat 2027 — 14 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Derslere Başlama / Bitiş",
        "dateText": "15 Şubat 2027 — 13 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Ders Ekleme / Silme",
        "dateText": "15 Şubat 2027 — 17 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Farklı Enstitüden / Anabilim Dalından Ders Alma Başvurusu",
        "dateText": "01 Şubat 2027 — 09 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Mazeretli Ders Kaydı Başvurusu",
        "dateText": "15 Şubat 2027 — 22 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Kayıt Dondurma Başvurusu (Son Tarih)",
        "dateText": "17 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Mazeretli Ders Kaydı",
        "dateText": "25 Şubat 2027 — 26 Şubat 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Tez Savunma Sınavı",
        "dateText": "14 Haziran 2027 — 06 Ağustos 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Seminer Sunumu",
        "dateText": "14 Haziran 2027 — 04 Temmuz 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Dönem Sonu Sınavı",
        "dateText": "14 Haziran 2027 — 27 Haziran 2027"
      },
      {
        "group": "BAHAR YARIYILI",
        "title": "Bütünleme Sınavı",
        "dateText": "28 Haziran 2027 — 04 Temmuz 2027"
      },
      {
        "group": "ERKEN BAŞVURU",
        "title": "Güz Yarıyılı Erken Başvuru Dönemi Öğrenci Kontenjanı İlanı ve Başvurusu",
        "dateText": "26 Nisan 2027 — 10 Mayıs 2027"
      },
      {
        "group": "ERKEN BAŞVURU",
        "title": "Güz Yarıyılı Erken Başvuru Dönemi Bilimsel Değerlendirme Sınavı ve Bilimsel Değerlendirme Sınav Notlarının OBİS’e Girişi",
        "dateText": "12 Mayıs 2027 — 13 Mayıs 2027"
      },
      {
        "group": "ERKEN BAŞVURU",
        "title": "Güz Yarıyılı Erken Başvuru Dönemi Ön Kayıt / Kesin Kayıt (Mezun adayları / Mezun öğrenciler için)",
        "dateText": "24 Mayıs 2027 — 28 Mayıs 2027"
      },
      {
        "group": "ERKEN BAŞVURU",
        "title": "Güz Yarıyılı Erken Başvuru Dönemi Kesin Kayıt (Mezun öğrenciler için)",
        "dateText": "19 Temmuz 2027 — 23 Temmuz 2027"
      }
    ]
  },
  {
    "id": "ek-sinav",
    "title": "Ek Sınav Takvimi",
    "subtitle": "11. Sayfa",
    "rows": [
      {
        "group": "EK SINAV",
        "title": "Ek Sınav Başvurusu",
        "dateText": "27 Eylül 2027 — 29 Eylül 2027"
      },
      {
        "group": "EK SINAV",
        "title": "Ek Sınav Programlarının İlanı",
        "dateText": "01 Ekim 2027"
      },
      {
        "group": "EK SINAV",
        "title": "Birinci Ek Sınav",
        "dateText": "04 Ekim 2027 — 08 Ekim 2027"
      },
      {
        "group": "EK SINAV",
        "title": "Birinci Ek Sınav Sonuçlarının İlanı",
        "dateText": "10 Ekim 2027"
      },
      {
        "group": "EK SINAV",
        "title": "İkinci Ek Sınav",
        "dateText": "11 Ekim 2027 — 15 Ekim 2027"
      },
      {
        "group": "EK SINAV",
        "title": "İkinci Ek Sınav Sonuçlarının İlanı",
        "dateText": "17 Ekim 2027"
      }
    ]
  },
  {
    "id": "resmi-tatiller",
    "title": "Resmi Tatiller",
    "subtitle": "12. Sayfa",
    "rows": [
      {
        "group": "Genel",
        "title": "Tarih Cumhuriyet Bayramı Perşembe Öğleden Sonra- Cuma 28 -",
        "dateText": "29 Ekim 2026"
      },
      {
        "group": "Genel",
        "title": "Yılbaşı Cuma",
        "dateText": "01 Ocak 2027"
      },
      {
        "group": "Genel",
        "title": "Ulusal Egemenlik ve Çocuk Bayramı Cuma",
        "dateText": "23 Nisan 2027"
      },
      {
        "group": "Genel",
        "title": "Emek ve Dayanışma Günü Cumartesi",
        "dateText": "01 Mayıs 2027"
      },
      {
        "group": "Genel",
        "title": "Ramazan Bayramı Pazartesi öğleden sonra-Salı- Çarşamba -Perşembe 8-9-10-",
        "dateText": "11 Mart 2027"
      },
      {
        "group": "Genel",
        "title": "Atatürk’ü Anma Gençlik ve Spor Bayramı Çarşamba",
        "dateText": "19 Mayıs 2027"
      },
      {
        "group": "Genel",
        "title": "Kurban Bayramı Cumartesi Öğleden Sonra-Pazar-Pazartesi-Salı-Çarşamba 15-16-17-18-",
        "dateText": "19 Mayıs 2027"
      },
      {
        "group": "Genel",
        "title": "Demokrasi Bayramı Perşembe",
        "dateText": "15 Temmuz 2027"
      },
      {
        "group": "Genel",
        "title": "Zafer Bayramı Pazartesi",
        "dateText": "30 Ağustos 2027"
      }
    ]
  }
];
