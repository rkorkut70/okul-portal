// Bu dosya docs/sinif_listeleri/*.xlsx dosyalarından scripts/sync_student_lists.py ile otomatik üretilmiştir.
export interface StudentRecord {
  no: number;
  studentId: string;
  name: string;
}

export interface BranchStudentList {
  branchCode: string;
  program: 'AHS' | 'FHS' | 'İHS';
  courseName: string;
  obisCode: string;
  students: StudentRecord[];
}

export const BRANCH_STUDENT_LISTS: BranchStudentList[] = [
  {
    "branchCode": "AHS 101",
    "program": "AHS",
    "courseName": "YD003 - Almanca Hazırlık Sınıfı",
    "obisCode": "AA02",
    "students": [
      {
        "no": 1,
        "studentId": "252810071",
        "name": "Ali Can FARUKOĞLU"
      },
      {
        "no": 2,
        "studentId": "252810048",
        "name": "Azra OKUMUŞ"
      },
      {
        "no": 3,
        "studentId": "252810037",
        "name": "Ceylin ALTINTAŞ"
      },
      {
        "no": 4,
        "studentId": "252810010",
        "name": "Eda KAVUZKOZ"
      },
      {
        "no": 5,
        "studentId": "252810062",
        "name": "Ekin YOLDAŞ"
      },
      {
        "no": 6,
        "studentId": "252810066",
        "name": "Elanur ARI"
      },
      {
        "no": 7,
        "studentId": "262810045",
        "name": "Elif Ece GÜRBÜZ"
      },
      {
        "no": 8,
        "studentId": "252810056",
        "name": "Enes ŞERBETCİOĞLU"
      },
      {
        "no": 9,
        "studentId": "252810027",
        "name": "Erdem YÜNCÜ"
      },
      {
        "no": 10,
        "studentId": "252810064",
        "name": "Eylül BALABAN"
      },
      {
        "no": 11,
        "studentId": "252810033",
        "name": "Gülizar SEYRAN"
      },
      {
        "no": 12,
        "studentId": "252810068",
        "name": "Kerem ÖZDEN"
      },
      {
        "no": 13,
        "studentId": "262810073",
        "name": "Muhammed Şirin ÖZDEMİR"
      },
      {
        "no": 14,
        "studentId": "252810026",
        "name": "Nurten İNAN"
      },
      {
        "no": 15,
        "studentId": "252810039",
        "name": "Pelin İlayda GÖNÜLCÜ"
      },
      {
        "no": 16,
        "studentId": "252810083",
        "name": "Selahaddin Eyyubi ÇİFTÇİ"
      },
      {
        "no": 17,
        "studentId": "242810061",
        "name": "Sıla Nur ESEN"
      },
      {
        "no": 18,
        "studentId": "262810034",
        "name": "Tan ORAL"
      },
      {
        "no": 19,
        "studentId": "262810055",
        "name": "Tekoşin ÜRPER"
      },
      {
        "no": 20,
        "studentId": "252810016",
        "name": "Timuçin İSAK"
      },
      {
        "no": 21,
        "studentId": "252810054",
        "name": "Tuğçe AKÇIL"
      }
    ]
  },
  {
    "branchCode": "AHS 102",
    "program": "AHS",
    "courseName": "YD003 - Almanca Hazırlık Sınıfı",
    "obisCode": "AA03",
    "students": [
      {
        "no": 1,
        "studentId": "262810031",
        "name": "Ada Türköz TUNÇER"
      },
      {
        "no": 2,
        "studentId": "262810052",
        "name": "Azra EROL"
      },
      {
        "no": 3,
        "studentId": "262810071",
        "name": "Berat GÖKALP"
      },
      {
        "no": 4,
        "studentId": "262810013",
        "name": "Cemre CAN"
      },
      {
        "no": 5,
        "studentId": "262810010",
        "name": "Ceren KARADENİZ"
      },
      {
        "no": 6,
        "studentId": "262810009",
        "name": "Ceylin KÜÇÜKYUMUK"
      },
      {
        "no": 7,
        "studentId": "262810015",
        "name": "Deniz KAN"
      },
      {
        "no": 8,
        "studentId": "262810018",
        "name": "Dilara UYSAL"
      },
      {
        "no": 9,
        "studentId": "262810050",
        "name": "Ela ERGÜN"
      },
      {
        "no": 10,
        "studentId": "262810048",
        "name": "Emin Seha ULUĞ"
      },
      {
        "no": 11,
        "studentId": "262810008",
        "name": "Erkincem UYSALAN"
      },
      {
        "no": 12,
        "studentId": "262810074",
        "name": "Hazal ATAHAN"
      },
      {
        "no": 13,
        "studentId": "262810047",
        "name": "Işıl ÇİFTÇİ"
      },
      {
        "no": 14,
        "studentId": "262810011",
        "name": "İpek GÖZMENER"
      },
      {
        "no": 15,
        "studentId": "252810028",
        "name": "İrem AKTAŞ"
      },
      {
        "no": 16,
        "studentId": "262810057",
        "name": "İrem SUBAŞIGÜLLER"
      },
      {
        "no": 17,
        "studentId": "262810053",
        "name": "Mehmet Can KAPLAN"
      },
      {
        "no": 18,
        "studentId": "262810024",
        "name": "Melike ÖZCAN"
      },
      {
        "no": 19,
        "studentId": "262810021",
        "name": "Meryem BARUT"
      },
      {
        "no": 20,
        "studentId": "262810038",
        "name": "Muhammed Muta KARATAŞ"
      },
      {
        "no": 21,
        "studentId": "262810044",
        "name": "Osman UĞURLU"
      },
      {
        "no": 22,
        "studentId": "262810037",
        "name": "Rüveyda Emine ŞAHİN"
      },
      {
        "no": 23,
        "studentId": "262810026",
        "name": "Selvi ÇİNE"
      },
      {
        "no": 24,
        "studentId": "262810022",
        "name": "Sena ALTINEL"
      },
      {
        "no": 25,
        "studentId": "262810029",
        "name": "Sena Zehra ÇİDEM"
      },
      {
        "no": 26,
        "studentId": "262810020",
        "name": "Serra UBAİD"
      },
      {
        "no": 27,
        "studentId": "262810007",
        "name": "Teslime YILMAZ"
      },
      {
        "no": 28,
        "studentId": "262810059",
        "name": "Yaren ARAS"
      },
      {
        "no": 29,
        "studentId": "262810061",
        "name": "Yaren Duru KURTULUŞ"
      },
      {
        "no": 30,
        "studentId": "262810016",
        "name": "Zeynep ÖRGÜN"
      },
      {
        "no": 31,
        "studentId": "262810058",
        "name": "Zeynep SARI"
      }
    ]
  },
  {
    "branchCode": "AHS 103",
    "program": "AHS",
    "courseName": "YD003 - Almanca Hazırlık Sınıfı",
    "obisCode": "AA04",
    "students": [
      {
        "no": 1,
        "studentId": "262810070",
        "name": "Aleyna ÖZER"
      },
      {
        "no": 2,
        "studentId": "262810046",
        "name": "Ali Deniz TOKDEMİR"
      },
      {
        "no": 3,
        "studentId": "262810069",
        "name": "Asrın Hazal İPEK"
      },
      {
        "no": 4,
        "studentId": "172518002",
        "name": "Begüm SALKIM"
      },
      {
        "no": 5,
        "studentId": "262810035",
        "name": "Ceren DENİZ"
      },
      {
        "no": 6,
        "studentId": "262810014",
        "name": "Ceren SARIALTIN"
      },
      {
        "no": 7,
        "studentId": "252810034",
        "name": "Çınar Sonat ÇIBUK"
      },
      {
        "no": 8,
        "studentId": "262810027",
        "name": "Defne BAĞÇECİ"
      },
      {
        "no": 9,
        "studentId": "262810039",
        "name": "Defne CAN"
      },
      {
        "no": 10,
        "studentId": "262810072",
        "name": "Derin EĞERCİ"
      },
      {
        "no": 11,
        "studentId": "262810019",
        "name": "Eda Ceyhan KÖSE"
      },
      {
        "no": 12,
        "studentId": "262810032",
        "name": "Edanur YILMAZ"
      },
      {
        "no": 13,
        "studentId": "262810028",
        "name": "Elif DEMİREL"
      },
      {
        "no": 14,
        "studentId": "262810049",
        "name": "Fatmagül KURT"
      },
      {
        "no": 15,
        "studentId": "262810042",
        "name": "Feyza CEBE"
      },
      {
        "no": 16,
        "studentId": "242810072",
        "name": "Görkem AKDENİZ"
      },
      {
        "no": 17,
        "studentId": "262810065",
        "name": "Gülse ÖZCANOĞLU"
      },
      {
        "no": 18,
        "studentId": "232810060",
        "name": "Irmak KOCAKÜLLAH"
      },
      {
        "no": 19,
        "studentId": "262810056",
        "name": "Mahmutcan GÜVEN"
      },
      {
        "no": 20,
        "studentId": "262810005",
        "name": "Mert Meydan CUMALİOĞLU"
      },
      {
        "no": 21,
        "studentId": "262810051",
        "name": "Naz MADENCİ"
      },
      {
        "no": 22,
        "studentId": "262810040",
        "name": "Nilda Nur YILDIZ"
      },
      {
        "no": 23,
        "studentId": "262810060",
        "name": "Seval ÇELİK"
      },
      {
        "no": 24,
        "studentId": "262810012",
        "name": "Sudenas ÇİNAR"
      },
      {
        "no": 25,
        "studentId": "262810025",
        "name": "Süleyman Ege TİNTİN"
      },
      {
        "no": 26,
        "studentId": "262810067",
        "name": "Şevval KARADAŞ"
      },
      {
        "no": 27,
        "studentId": "262810066",
        "name": "Şevval TAŞER"
      },
      {
        "no": 28,
        "studentId": "262810017",
        "name": "Yağmur BAYSAN"
      },
      {
        "no": 29,
        "studentId": "262810006",
        "name": "Yavuz EFE"
      }
    ]
  },
  {
    "branchCode": "FHS 101",
    "program": "FHS",
    "courseName": "YD002 - Fransızca Hazırlık Sınıfı",
    "obisCode": "AA02",
    "students": [
      {
        "no": 1,
        "studentId": "252811026",
        "name": "Ada Mina UMUTLU"
      },
      {
        "no": 2,
        "studentId": "252811051",
        "name": "Ali Kaya MADENCİ"
      },
      {
        "no": 3,
        "studentId": "242811008",
        "name": "Aybars TULUM"
      },
      {
        "no": 4,
        "studentId": "262811052",
        "name": "Ceylin TAŞKIRAN"
      },
      {
        "no": 5,
        "studentId": "252811035",
        "name": "Ece TEDİK"
      },
      {
        "no": 6,
        "studentId": "232811041",
        "name": "Eda ÇELEBİ"
      },
      {
        "no": 7,
        "studentId": "242811002",
        "name": "Ege AVCI"
      },
      {
        "no": 8,
        "studentId": "262811035",
        "name": "Elanaz SÖNMEZ"
      },
      {
        "no": 9,
        "studentId": "252811058",
        "name": "Elif SEKENDİZ"
      },
      {
        "no": 10,
        "studentId": "252811040",
        "name": "Elisa AÇIKGÖZ"
      },
      {
        "no": 11,
        "studentId": "242811016",
        "name": "Erçil Yaren ÖZCAN"
      },
      {
        "no": 12,
        "studentId": "242811005",
        "name": "Evren İlke ŞAHİN"
      },
      {
        "no": 13,
        "studentId": "262811062",
        "name": "Ezgi KURT"
      },
      {
        "no": 14,
        "studentId": "252811055",
        "name": "Fatma Türkan SEPETÇİ"
      },
      {
        "no": 15,
        "studentId": "252811032",
        "name": "Feyza YILMAN"
      },
      {
        "no": 16,
        "studentId": "252811068",
        "name": "Gülsena DEMİRCAN"
      },
      {
        "no": 17,
        "studentId": "252811044",
        "name": "Iraz SEMERCİ"
      },
      {
        "no": 18,
        "studentId": "232811039",
        "name": "İclal Ecrin ÜNSAL"
      },
      {
        "no": 19,
        "studentId": "252811046",
        "name": "İpek Elif ÖLÇÜ"
      },
      {
        "no": 20,
        "studentId": "262811031",
        "name": "Musa DURAN"
      },
      {
        "no": 21,
        "studentId": "252811063",
        "name": "Nisa İmran TAŞTEKİN"
      },
      {
        "no": 22,
        "studentId": "252811064",
        "name": "Nupel ERPOLAT"
      },
      {
        "no": 23,
        "studentId": "252811009",
        "name": "Zeynep KARATAŞ"
      }
    ]
  },
  {
    "branchCode": "FHS 102",
    "program": "FHS",
    "courseName": "YD002 - Fransızca Hazırlık Sınıfı",
    "obisCode": "AA03",
    "students": [
      {
        "no": 1,
        "studentId": "252811014",
        "name": "Aden Alperen UYSAK"
      },
      {
        "no": 2,
        "studentId": "252811062",
        "name": "Aden Asya MEMOĞLU"
      },
      {
        "no": 3,
        "studentId": "262811010",
        "name": "Ahmet Eyüp AVCI"
      },
      {
        "no": 4,
        "studentId": "262811036",
        "name": "Alperen ERTÜRK"
      },
      {
        "no": 5,
        "studentId": "252811071",
        "name": "Aslı Ceren ÇANDIR"
      },
      {
        "no": 6,
        "studentId": "252811028",
        "name": "Ayşe Nur ÇAĞLAR"
      },
      {
        "no": 7,
        "studentId": "262811067",
        "name": "Benan Ecem AKFINDIK"
      },
      {
        "no": 8,
        "studentId": "252811022",
        "name": "Deniz ERİŞ"
      },
      {
        "no": 9,
        "studentId": "262811016",
        "name": "Eda AYDIN"
      },
      {
        "no": 10,
        "studentId": "262811002",
        "name": "Ege EVCİ"
      },
      {
        "no": 11,
        "studentId": "262811019",
        "name": "Elifnaz DERE"
      },
      {
        "no": 12,
        "studentId": "252811073",
        "name": "Emel ŞAYİR"
      },
      {
        "no": 13,
        "studentId": "262811068",
        "name": "Esin DEMİRÖZ"
      },
      {
        "no": 14,
        "studentId": "252811043",
        "name": "Eylem BABACANOĞLU"
      },
      {
        "no": 15,
        "studentId": "262811042",
        "name": "Eylül BAŞEL"
      },
      {
        "no": 16,
        "studentId": "262811028",
        "name": "Eylül CEYLAN"
      },
      {
        "no": 17,
        "studentId": "262811049",
        "name": "Ezel Efsa ÖZTÜRK"
      },
      {
        "no": 18,
        "studentId": "262811057",
        "name": "Havin ADA"
      },
      {
        "no": 19,
        "studentId": "252811007",
        "name": "Hüseyin Utku DEMİR"
      },
      {
        "no": 20,
        "studentId": "262811064",
        "name": "Irmak CAN"
      },
      {
        "no": 21,
        "studentId": "262811040",
        "name": "Kardelen BİLMEZ"
      },
      {
        "no": 22,
        "studentId": "252811015",
        "name": "Kerim Mert ALKAN"
      },
      {
        "no": 23,
        "studentId": "262811008",
        "name": "Rümeysa AKA"
      },
      {
        "no": 24,
        "studentId": "262811066",
        "name": "Sinan KİRKİT"
      },
      {
        "no": 25,
        "studentId": "152508021",
        "name": "Ufuk ŞENOCAK"
      },
      {
        "no": 26,
        "studentId": "262811004",
        "name": "Ülkü ŞENGÜL"
      },
      {
        "no": 27,
        "studentId": "262811047",
        "name": "Yağmur Ceren SAZAK"
      },
      {
        "no": 28,
        "studentId": "262811018",
        "name": "Yağmur GÜLER"
      },
      {
        "no": 29,
        "studentId": "252811057",
        "name": "Yağmur YELMEN"
      }
    ]
  },
  {
    "branchCode": "FHS 103",
    "program": "FHS",
    "courseName": "YD002 - Fransızca Hazırlık Sınıfı",
    "obisCode": "AA04",
    "students": [
      {
        "no": 1,
        "studentId": "262811032",
        "name": "Alize ERKAL"
      },
      {
        "no": 2,
        "studentId": "262811021",
        "name": "Beren Sude HARMAN"
      },
      {
        "no": 3,
        "studentId": "262811026",
        "name": "Çağla AKIN"
      },
      {
        "no": 4,
        "studentId": "262811027",
        "name": "Deniz KAYTAN"
      },
      {
        "no": 5,
        "studentId": "262811055",
        "name": "Ecrin İLHAN"
      },
      {
        "no": 6,
        "studentId": "262811003",
        "name": "Eda UZUNDİREK"
      },
      {
        "no": 7,
        "studentId": "262811012",
        "name": "Ela KURBAN"
      },
      {
        "no": 8,
        "studentId": "262811041",
        "name": "Elif HAŞILOĞLU"
      },
      {
        "no": 9,
        "studentId": "262811022",
        "name": "Eslem Nur ÇAKIR"
      },
      {
        "no": 10,
        "studentId": "262811063",
        "name": "Eylül MUTLU"
      },
      {
        "no": 11,
        "studentId": "232811034",
        "name": "Eyüpcan ÇAĞAN"
      },
      {
        "no": 12,
        "studentId": "262811005",
        "name": "Hatice ŞAHAN"
      },
      {
        "no": 13,
        "studentId": "262811043",
        "name": "Hayrünnisa KURT"
      },
      {
        "no": 14,
        "studentId": "252811042",
        "name": "İlkim ERASLAN"
      },
      {
        "no": 15,
        "studentId": "262811051",
        "name": "İrem BUCAK"
      },
      {
        "no": 16,
        "studentId": "252811050",
        "name": "Kaan ÖZDEMİR"
      },
      {
        "no": 17,
        "studentId": "262811024",
        "name": "Naz BAYBAŞ"
      },
      {
        "no": 18,
        "studentId": "262811017",
        "name": "Naz YURDAKUL"
      },
      {
        "no": 19,
        "studentId": "262811058",
        "name": "Nesli Işılay UÇAR"
      },
      {
        "no": 20,
        "studentId": "262811007",
        "name": "Nilsu DURAN"
      },
      {
        "no": 21,
        "studentId": "262811015",
        "name": "Onur AKARSU"
      },
      {
        "no": 22,
        "studentId": "262811033",
        "name": "Rüya ARDALI"
      },
      {
        "no": 23,
        "studentId": "262811056",
        "name": "Sare MACAR"
      },
      {
        "no": 24,
        "studentId": "262811048",
        "name": "Sedef AKARSU"
      },
      {
        "no": 25,
        "studentId": "262811029",
        "name": "Serra Neval KURT"
      },
      {
        "no": 26,
        "studentId": "262811065",
        "name": "Şeval TURAN"
      },
      {
        "no": 27,
        "studentId": "262811009",
        "name": "Şevval ŞAN"
      },
      {
        "no": 28,
        "studentId": "262811045",
        "name": "Victoria Selen BADOĞLU"
      },
      {
        "no": 29,
        "studentId": "262811023",
        "name": "Yaren Liva COŞKUNER"
      },
      {
        "no": 30,
        "studentId": "262811039",
        "name": "Yusuf Doğan YILMAZ"
      },
      {
        "no": 31,
        "studentId": "262811046",
        "name": "Zehra DEMİRBİLEK"
      },
      {
        "no": 32,
        "studentId": "262811050",
        "name": "Zehra Naz DİNÇ"
      },
      {
        "no": 33,
        "studentId": "262811011",
        "name": "Zeliha EYYÜPOĞLU"
      },
      {
        "no": 34,
        "studentId": "262811030",
        "name": "Zeynep Eylül BUĞA"
      }
    ]
  },
  {
    "branchCode": "İHS 101",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA02",
    "students": [
      {
        "no": 1,
        "studentId": "262809028",
        "name": "Ahmet ÇAVDARCI"
      },
      {
        "no": 2,
        "studentId": "261801044",
        "name": "Ahmet Ege KIRLI"
      },
      {
        "no": 3,
        "studentId": "262809012",
        "name": "Arhan CANDEMİR"
      },
      {
        "no": 4,
        "studentId": "262809041",
        "name": "Batuhan Toprak YILMAZ"
      },
      {
        "no": 5,
        "studentId": "262809015",
        "name": "Beren APAYDIN"
      },
      {
        "no": 6,
        "studentId": "262809046",
        "name": "Bilal ATABEK"
      },
      {
        "no": 7,
        "studentId": "262809032",
        "name": "Canan KARACAN"
      },
      {
        "no": 8,
        "studentId": "262017020",
        "name": "Cansu GASSALOĞLU"
      },
      {
        "no": 9,
        "studentId": "262809013",
        "name": "Damla DEMİR"
      },
      {
        "no": 10,
        "studentId": "262809025",
        "name": "Defne BALCI"
      },
      {
        "no": 11,
        "studentId": "261801040",
        "name": "Efe Bora ATAR"
      },
      {
        "no": 12,
        "studentId": "261802041",
        "name": "Emre SEMİZ"
      },
      {
        "no": 13,
        "studentId": "262017046",
        "name": "Gülçe HASDERELİ"
      },
      {
        "no": 14,
        "studentId": "262017026",
        "name": "Helin SULHAN"
      },
      {
        "no": 15,
        "studentId": "262017016",
        "name": "İlksen ÇOBAN"
      },
      {
        "no": 16,
        "studentId": "262809005",
        "name": "Kardelen ÜREME"
      },
      {
        "no": 17,
        "studentId": "262017024",
        "name": "Kemaleddin Yavuz Selim AKINCI"
      },
      {
        "no": 18,
        "studentId": "261801042",
        "name": "Mehmet Can ŞAHAN"
      },
      {
        "no": 19,
        "studentId": "262809076",
        "name": "Meryem GÜLAP"
      },
      {
        "no": 20,
        "studentId": "262809072",
        "name": "Muhsincan DEMİRHAN"
      },
      {
        "no": 21,
        "studentId": "261805063",
        "name": "Mustafa Cem BULUT"
      },
      {
        "no": 22,
        "studentId": "262809010",
        "name": "Özge BALIKCI"
      },
      {
        "no": 23,
        "studentId": "262809070",
        "name": "Rümeysa YILDIRIM"
      },
      {
        "no": 24,
        "studentId": "262809059",
        "name": "Selim GÜLŞAN"
      },
      {
        "no": 25,
        "studentId": "262809066",
        "name": "Sultan Gizem GÖZDE"
      },
      {
        "no": 26,
        "studentId": "262809061",
        "name": "Veysel YİGİT"
      },
      {
        "no": 27,
        "studentId": "262017049",
        "name": "Viyan Soran TAMEROĞLU"
      },
      {
        "no": 28,
        "studentId": "262809023",
        "name": "Zeliha YILDIZ"
      },
      {
        "no": 29,
        "studentId": "262809056",
        "name": "Zeynep Aslı ATEŞ"
      }
    ]
  },
  {
    "branchCode": "İHS 102",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA03",
    "students": [
      {
        "no": 1,
        "studentId": "262017042",
        "name": "Adil ŞEKER"
      },
      {
        "no": 2,
        "studentId": "261805104",
        "name": "Ahmetcan KARAKAŞ"
      },
      {
        "no": 3,
        "studentId": "261802005",
        "name": "Alexandr POPOV"
      },
      {
        "no": 4,
        "studentId": "261805058",
        "name": "Ali Kemal ACAN"
      },
      {
        "no": 5,
        "studentId": "261805064",
        "name": "Arda ÇİFCİ"
      },
      {
        "no": 6,
        "studentId": "261804039",
        "name": "Azel SİVRİ"
      },
      {
        "no": 7,
        "studentId": "261804020",
        "name": "Begüm ULUSOY"
      },
      {
        "no": 8,
        "studentId": "261805032",
        "name": "Berkant SAVRAN"
      },
      {
        "no": 9,
        "studentId": "262017037",
        "name": "Büşra SARI"
      },
      {
        "no": 10,
        "studentId": "262809073",
        "name": "Cansu GÖK"
      },
      {
        "no": 11,
        "studentId": "262809038",
        "name": "Defne Melis VAROL"
      },
      {
        "no": 12,
        "studentId": "261804040",
        "name": "Efe AKÇİLPUNAR"
      },
      {
        "no": 13,
        "studentId": "261802030",
        "name": "Efe YILMAZ"
      },
      {
        "no": 14,
        "studentId": "261805088",
        "name": "Ege Berk ÇINAR"
      },
      {
        "no": 15,
        "studentId": "261801029",
        "name": "Elif Eylül TARAKÇIOĞLU"
      },
      {
        "no": 16,
        "studentId": "261804025",
        "name": "Erdeniz Ekmel EV"
      },
      {
        "no": 17,
        "studentId": "261802021",
        "name": "Gülüstan DAĞ"
      },
      {
        "no": 18,
        "studentId": "263909021",
        "name": "Irmak ÖZDOĞAN"
      },
      {
        "no": 19,
        "studentId": "261805071",
        "name": "İbrahim AYDOĞAN"
      },
      {
        "no": 20,
        "studentId": "261802072",
        "name": "İbrahim Eymen ÖZLÜ"
      },
      {
        "no": 21,
        "studentId": "261804035",
        "name": "İrem BERBEROĞLU"
      },
      {
        "no": 22,
        "studentId": "263909062",
        "name": "Kerem Eymen PEKMEZCİ"
      },
      {
        "no": 23,
        "studentId": "262809045",
        "name": "Muhammed Kayra ARVAS"
      },
      {
        "no": 24,
        "studentId": "262809048",
        "name": "Suna SEVER"
      },
      {
        "no": 25,
        "studentId": "261805038",
        "name": "Yağmur Nisa OKUMUŞ"
      },
      {
        "no": 26,
        "studentId": "211801059",
        "name": "Zehra KAYA"
      }
    ]
  },
  {
    "branchCode": "İHS 103",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA04",
    "students": [
      {
        "no": 1,
        "studentId": "261805097",
        "name": "Ali Refik BESİ"
      },
      {
        "no": 2,
        "studentId": "251802069",
        "name": "Anıl KARA"
      },
      {
        "no": 3,
        "studentId": "261804031",
        "name": "Arda MIHLATIS"
      },
      {
        "no": 4,
        "studentId": "251801053",
        "name": "Asude Sıla GÜNİ"
      },
      {
        "no": 5,
        "studentId": "261801031",
        "name": "Doğa ÜÇÖZ"
      },
      {
        "no": 6,
        "studentId": "261805042",
        "name": "Duru ÇAKIR"
      },
      {
        "no": 7,
        "studentId": "262809034",
        "name": "Emine GÖÇER"
      },
      {
        "no": 8,
        "studentId": "261801043",
        "name": "Fatma CELEP"
      },
      {
        "no": 9,
        "studentId": "261802013",
        "name": "Firdevs ALKAN"
      },
      {
        "no": 10,
        "studentId": "261805099",
        "name": "Güler İŞKEY"
      },
      {
        "no": 11,
        "studentId": "2612200202",
        "name": "Halit Ahmet AKDEMİR"
      },
      {
        "no": 12,
        "studentId": "261804056",
        "name": "Jan ACAR"
      },
      {
        "no": 13,
        "studentId": "261805029",
        "name": "Metin ARSLAN"
      },
      {
        "no": 14,
        "studentId": "261803029",
        "name": "Muhammed Yuşa TAŞPINAR"
      },
      {
        "no": 15,
        "studentId": "262809042",
        "name": "Mustafa Esat BİLECAN"
      },
      {
        "no": 16,
        "studentId": "261802012",
        "name": "Ömer Faruk KÖRİSMAİL"
      },
      {
        "no": 17,
        "studentId": "261801036",
        "name": "Rabia Gül ABUR"
      },
      {
        "no": 18,
        "studentId": "261805051",
        "name": "Recep Berk AKKOÇ"
      },
      {
        "no": 19,
        "studentId": "261801009",
        "name": "Semiha Selen SARIBAŞ"
      },
      {
        "no": 20,
        "studentId": "263909057",
        "name": "Sude Şevval ÖZCAN"
      },
      {
        "no": 21,
        "studentId": "261804026",
        "name": "Şahin DOĞAN"
      },
      {
        "no": 22,
        "studentId": "262809030",
        "name": "Şevval Ada DAŞDEMİR"
      },
      {
        "no": 23,
        "studentId": "261803056",
        "name": "Utku Efe DİKİCİ"
      },
      {
        "no": 24,
        "studentId": "261804055",
        "name": "Yağmur Dilan DURMAZ"
      },
      {
        "no": 25,
        "studentId": "263909030",
        "name": "Zeynep Berre ÇINAR"
      }
    ]
  },
  {
    "branchCode": "İHS 104",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA05",
    "students": [
      {
        "no": 1,
        "studentId": "251805085",
        "name": "Ahmet Doğukan YILDIZ"
      },
      {
        "no": 2,
        "studentId": "261803041",
        "name": "Arife Tuana KARDOĞAN"
      },
      {
        "no": 3,
        "studentId": "251804095",
        "name": "Arslan Can KALPAKÇIOĞLU"
      },
      {
        "no": 4,
        "studentId": "263909013",
        "name": "Ayşegül ÖZ"
      },
      {
        "no": 5,
        "studentId": "261805040",
        "name": "Ayşen KARAMAN"
      },
      {
        "no": 6,
        "studentId": "261805072",
        "name": "Bahar AKŞUN"
      },
      {
        "no": 7,
        "studentId": "261805075",
        "name": "Berranur UYAR"
      },
      {
        "no": 8,
        "studentId": "251803052",
        "name": "Betül Şeyma BİLGİN"
      },
      {
        "no": 9,
        "studentId": "261802058",
        "name": "Cavit KARAMAN"
      },
      {
        "no": 10,
        "studentId": "261805027",
        "name": "Çağrı Samet KAPLAN"
      },
      {
        "no": 11,
        "studentId": "261804063",
        "name": "Emrullah TÜRKER"
      },
      {
        "no": 12,
        "studentId": "261802043",
        "name": "Eray AKTAN"
      },
      {
        "no": 13,
        "studentId": "261801034",
        "name": "Eylül ÖZDEMİR"
      },
      {
        "no": 14,
        "studentId": "251802101",
        "name": "Mete ŞİMŞEK"
      },
      {
        "no": 15,
        "studentId": "261802050",
        "name": "Mustafa KUZUKESEN"
      },
      {
        "no": 16,
        "studentId": "261802065",
        "name": "Muzaffer Kaan BOSTAN"
      },
      {
        "no": 17,
        "studentId": "261804045",
        "name": "Ronahi EROL"
      },
      {
        "no": 18,
        "studentId": "261804030",
        "name": "Rozem Tuana SEZGİN"
      },
      {
        "no": 19,
        "studentId": "261802054",
        "name": "Yağız Alperen MAŞA"
      }
    ]
  },
  {
    "branchCode": "İHS 105",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA06",
    "students": [
      {
        "no": 1,
        "studentId": "261804022",
        "name": "Ahmet KAPLAN"
      },
      {
        "no": 2,
        "studentId": "251805113",
        "name": "Ali Kaan ÖZKAN"
      },
      {
        "no": 3,
        "studentId": "253909075",
        "name": "Alim Berat KARAMAN"
      },
      {
        "no": 4,
        "studentId": "221802007",
        "name": "Asurhan BAŞ"
      },
      {
        "no": 5,
        "studentId": "253909070",
        "name": "Batukan AKGÜL"
      },
      {
        "no": 6,
        "studentId": "263909011",
        "name": "Berkay DURMUŞ"
      },
      {
        "no": 7,
        "studentId": "251805126",
        "name": "Efe MUTLU"
      },
      {
        "no": 8,
        "studentId": "263909026",
        "name": "Elif Naz GÜNGÖR"
      },
      {
        "no": 9,
        "studentId": "251803053",
        "name": "Enes Can MERT"
      },
      {
        "no": 10,
        "studentId": "261802028",
        "name": "Enes UYANIK"
      },
      {
        "no": 11,
        "studentId": "251804036",
        "name": "Eren KUYUMCU"
      },
      {
        "no": 12,
        "studentId": "251801031",
        "name": "Fatma İlayda BAKAN"
      },
      {
        "no": 13,
        "studentId": "261802062",
        "name": "Halil Efe DEĞİRMENCİ"
      },
      {
        "no": 14,
        "studentId": "261802038",
        "name": "Kaan BÜYÜKYILDIZ"
      },
      {
        "no": 15,
        "studentId": "261804046",
        "name": "Kazım Muhammed KILIÇ"
      },
      {
        "no": 16,
        "studentId": "262809100",
        "name": "Mehmet Anıl GEDİK"
      },
      {
        "no": 17,
        "studentId": "261805053",
        "name": "Metehan ÖNER"
      },
      {
        "no": 18,
        "studentId": "253909057",
        "name": "Mukadder Hayat ZORLU"
      },
      {
        "no": 19,
        "studentId": "243909032",
        "name": "Pelin Su KAYHAN"
      },
      {
        "no": 20,
        "studentId": "261801028",
        "name": "Selen Ekin ALTAN"
      },
      {
        "no": 21,
        "studentId": "251801042",
        "name": "Seyfi Can KÖK"
      },
      {
        "no": 22,
        "studentId": "261803046",
        "name": "Tuğra Toprak SEVİM"
      }
    ]
  },
  {
    "branchCode": "İHS 106",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA07",
    "students": [
      {
        "no": 1,
        "studentId": "261802032",
        "name": "Abdurrahman BALTACI"
      },
      {
        "no": 2,
        "studentId": "261802063",
        "name": "Ali Anıl İNCE"
      },
      {
        "no": 3,
        "studentId": "262809097",
        "name": "Alper BÜLBÜL"
      },
      {
        "no": 4,
        "studentId": "261802026",
        "name": "Atakan KONYALI"
      },
      {
        "no": 5,
        "studentId": "261805074",
        "name": "Burak DERTLİ"
      },
      {
        "no": 6,
        "studentId": "261803049",
        "name": "Egemen AKTAŞ"
      },
      {
        "no": 7,
        "studentId": "251801051",
        "name": "Ela BALKAN"
      },
      {
        "no": 8,
        "studentId": "261802027",
        "name": "Emre Kerem EREN"
      },
      {
        "no": 9,
        "studentId": "261805089",
        "name": "Eymen AKIN"
      },
      {
        "no": 10,
        "studentId": "253909055",
        "name": "Gizem ÖZGÜN"
      },
      {
        "no": 11,
        "studentId": "261802024",
        "name": "Halil SARIERKEK"
      },
      {
        "no": 12,
        "studentId": "251801045",
        "name": "Hatice YILMAZ"
      },
      {
        "no": 13,
        "studentId": "261805031",
        "name": "Mehmet Ali AKTAŞ"
      },
      {
        "no": 14,
        "studentId": "261805062",
        "name": "Mehmet Ali ÖZKAN"
      },
      {
        "no": 15,
        "studentId": "241801041",
        "name": "Mehmet MANAV"
      },
      {
        "no": 16,
        "studentId": "261801014",
        "name": "Metin Can ERTENE"
      },
      {
        "no": 17,
        "studentId": "263909059",
        "name": "Mustafa AKPINAR"
      },
      {
        "no": 18,
        "studentId": "261805111",
        "name": "Mustafa Evren KAYA"
      },
      {
        "no": 19,
        "studentId": "261803045",
        "name": "Nihat KÜÇÜK"
      },
      {
        "no": 20,
        "studentId": "261801006",
        "name": "Özgür Deniz ASLAN"
      },
      {
        "no": 21,
        "studentId": "261804057",
        "name": "Rukiye Sudenaz AKGÜN"
      },
      {
        "no": 22,
        "studentId": "261802037",
        "name": "Talha ALKAÇ"
      },
      {
        "no": 23,
        "studentId": "263909025",
        "name": "Yaren ÖZALTIN"
      },
      {
        "no": 24,
        "studentId": "251804080",
        "name": "Yusuf ALKANER"
      }
    ]
  },
  {
    "branchCode": "İHS 107",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA08",
    "students": [
      {
        "no": 1,
        "studentId": "261805044",
        "name": "Adnan Beran ÇİÇEK"
      },
      {
        "no": 2,
        "studentId": "251801056",
        "name": "Ahmet Enes KOÇLU"
      },
      {
        "no": 3,
        "studentId": "251801033",
        "name": "Berke UYGAN"
      },
      {
        "no": 4,
        "studentId": "261804061",
        "name": "Cemal Efe AKSOYLU"
      },
      {
        "no": 5,
        "studentId": "263909033",
        "name": "Çağtay ÇALIŞKAN"
      },
      {
        "no": 6,
        "studentId": "251804054",
        "name": "Egemen BENLİ"
      },
      {
        "no": 7,
        "studentId": "251802060",
        "name": "Ekin MERCAN"
      },
      {
        "no": 8,
        "studentId": "263909037",
        "name": "Elif DEMİREL"
      },
      {
        "no": 9,
        "studentId": "263909031",
        "name": "Eylül Zarif DADÜK"
      },
      {
        "no": 10,
        "studentId": "263909043",
        "name": "Eyüp Gürkan GÖNÜLBAĞI"
      },
      {
        "no": 11,
        "studentId": "261805035",
        "name": "Mehmet Arif ALTINTAŞ"
      },
      {
        "no": 12,
        "studentId": "261802055",
        "name": "Mustafa DEMİR"
      },
      {
        "no": 13,
        "studentId": "261805030",
        "name": "Mustafa Uğur KORKUT"
      },
      {
        "no": 14,
        "studentId": "251802106",
        "name": "Nesrın KARAGÖZ"
      },
      {
        "no": 15,
        "studentId": "241801039",
        "name": "Rabia Ada ERSOY"
      },
      {
        "no": 16,
        "studentId": "251802052",
        "name": "Samet ÇELEBİ"
      },
      {
        "no": 17,
        "studentId": "253909081",
        "name": "Seda BUDAN"
      },
      {
        "no": 18,
        "studentId": "251802038",
        "name": "Sedagül SARI"
      },
      {
        "no": 19,
        "studentId": "261801020",
        "name": "Sude Naz GEYİK"
      },
      {
        "no": 20,
        "studentId": "253909074",
        "name": "Sudenaz ÇELİK"
      },
      {
        "no": 21,
        "studentId": "253909069",
        "name": "Sudenaz ŞENSOY"
      },
      {
        "no": 22,
        "studentId": "261805034",
        "name": "Yunus Emre ALPAY"
      },
      {
        "no": 23,
        "studentId": "261804023",
        "name": "Ziya AKIN"
      }
    ]
  },
  {
    "branchCode": "İHS 108",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA09",
    "students": [
      {
        "no": 1,
        "studentId": "261804027",
        "name": "Arda Can KATAR"
      },
      {
        "no": 2,
        "studentId": "261803038",
        "name": "Başak YILMAZ"
      },
      {
        "no": 3,
        "studentId": "261805043",
        "name": "Büşra DİLER"
      },
      {
        "no": 4,
        "studentId": "261805046",
        "name": "Fatma Gamze GÖRKEN"
      },
      {
        "no": 5,
        "studentId": "261804067",
        "name": "Hamza GÜLBETEKİN"
      },
      {
        "no": 6,
        "studentId": "251802091",
        "name": "Hasan Fevzi DEMİR"
      },
      {
        "no": 7,
        "studentId": "261805068",
        "name": "Hatice ÖZDOĞAN"
      },
      {
        "no": 8,
        "studentId": "251801036",
        "name": "Hatice YAVUZ"
      },
      {
        "no": 9,
        "studentId": "261805037",
        "name": "Hüseyin Berk SERÇEOĞLU"
      },
      {
        "no": 10,
        "studentId": "261805047",
        "name": "İbrahim KARAATEŞ"
      },
      {
        "no": 11,
        "studentId": "263909022",
        "name": "Mehmet Kadir YALÇIN"
      },
      {
        "no": 12,
        "studentId": "261804093",
        "name": "Mehmet TOP"
      },
      {
        "no": 13,
        "studentId": "261805107",
        "name": "Melisa BİNGÖL"
      },
      {
        "no": 14,
        "studentId": "261801021",
        "name": "Mert BALCIOĞLU"
      },
      {
        "no": 15,
        "studentId": "261802051",
        "name": "Muhammed Arda İNCELER"
      },
      {
        "no": 16,
        "studentId": "261805061",
        "name": "Mustafa DALDAL"
      },
      {
        "no": 17,
        "studentId": "251803056",
        "name": "Mürşide FİLİK"
      },
      {
        "no": 18,
        "studentId": "261805085",
        "name": "Ömer Kaan ÇAMUR"
      },
      {
        "no": 19,
        "studentId": "261805060",
        "name": "Recep Fazlı KAR"
      },
      {
        "no": 20,
        "studentId": "263909004",
        "name": "Selin DAĞLIGİL"
      },
      {
        "no": 21,
        "studentId": "261804090",
        "name": "Semra YILDIRIM"
      },
      {
        "no": 22,
        "studentId": "261804062",
        "name": "Talat KAYA"
      },
      {
        "no": 23,
        "studentId": "251801067",
        "name": "Yasemin YAVUZ"
      }
    ]
  },
  {
    "branchCode": "İHS 109",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA10",
    "students": [
      {
        "no": 1,
        "studentId": "263909054",
        "name": "Ahmet BAL"
      },
      {
        "no": 2,
        "studentId": "253909080",
        "name": "Aybuke KILIÇPARLAR"
      },
      {
        "no": 3,
        "studentId": "261801039",
        "name": "Beril BAYRAKTAR"
      },
      {
        "no": 4,
        "studentId": "251803060",
        "name": "Burak Efe TORUN"
      },
      {
        "no": 5,
        "studentId": "261804052",
        "name": "Burak GÖÇ"
      },
      {
        "no": 6,
        "studentId": "261805087",
        "name": "Deniz ÖZBULUT"
      },
      {
        "no": 7,
        "studentId": "261804044",
        "name": "Efe Deniz AKAR"
      },
      {
        "no": 8,
        "studentId": "261802068",
        "name": "Elif ÖZEN"
      },
      {
        "no": 9,
        "studentId": "261802087",
        "name": "Erdem KARTAL"
      },
      {
        "no": 10,
        "studentId": "261805036",
        "name": "Eylül Nisa SEVİNİŞ"
      },
      {
        "no": 11,
        "studentId": "261801008",
        "name": "Gökdeniz UYSAL"
      },
      {
        "no": 12,
        "studentId": "261802031",
        "name": "Ilgaz Diyar ŞENOCAK"
      },
      {
        "no": 13,
        "studentId": "251802056",
        "name": "Kürşat Yavuz YILDIZ"
      },
      {
        "no": 14,
        "studentId": "251803063",
        "name": "Mehmet Ali KAYA"
      },
      {
        "no": 15,
        "studentId": "261805076",
        "name": "Mehmet Enes KESKİN"
      },
      {
        "no": 16,
        "studentId": "261804048",
        "name": "Murat Ege YILDIRIM"
      },
      {
        "no": 17,
        "studentId": "261802053",
        "name": "Nisa ATİLA"
      },
      {
        "no": 18,
        "studentId": "261802018",
        "name": "Oğuzhan ÜNLÜ"
      },
      {
        "no": 19,
        "studentId": "262809067",
        "name": "Şeyma BULDU"
      },
      {
        "no": 20,
        "studentId": "261805092",
        "name": "Umut CENGİZ"
      },
      {
        "no": 21,
        "studentId": "261805086",
        "name": "Yaşar Barış YAVUZ"
      },
      {
        "no": 22,
        "studentId": "261801035",
        "name": "Yunus Emre OĞUZ"
      },
      {
        "no": 23,
        "studentId": "261804066",
        "name": "Yusuf ÇALIŞKAN"
      },
      {
        "no": 24,
        "studentId": "261803053",
        "name": "Yusuf Hamza BOR"
      },
      {
        "no": 25,
        "studentId": "261802039",
        "name": "Yusuf İLKAYA"
      },
      {
        "no": 26,
        "studentId": "261804060",
        "name": "Yusuf Talha DOĞAN"
      }
    ]
  },
  {
    "branchCode": "İHS 110",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA11",
    "students": [
      {
        "no": 1,
        "studentId": "261805090",
        "name": "Ali ALEVCİ"
      },
      {
        "no": 2,
        "studentId": "261801023",
        "name": "Arda ULAK"
      },
      {
        "no": 3,
        "studentId": "261805073",
        "name": "Ebrar HATİP"
      },
      {
        "no": 4,
        "studentId": "261804033",
        "name": "Emre HAVVAT"
      },
      {
        "no": 5,
        "studentId": "2511900102",
        "name": "Emrullah KELEŞ"
      },
      {
        "no": 6,
        "studentId": "261801013",
        "name": "Fatih MACİT"
      },
      {
        "no": 7,
        "studentId": "261801024",
        "name": "Kaan ADIGÜZEL"
      },
      {
        "no": 8,
        "studentId": "251802042",
        "name": "Mehmet ÖREN"
      },
      {
        "no": 9,
        "studentId": "261804024",
        "name": "Muhammed Yusuf GÜRBUDAK"
      },
      {
        "no": 10,
        "studentId": "263909065",
        "name": "Naciye Nur TUNÇ"
      },
      {
        "no": 11,
        "studentId": "261805056",
        "name": "Ömer Faruk ÖZEN"
      },
      {
        "no": 12,
        "studentId": "263909060",
        "name": "Özge Irmak ÖZKAN"
      },
      {
        "no": 13,
        "studentId": "261803036",
        "name": "Salih GENÇ"
      },
      {
        "no": 14,
        "studentId": "261805094",
        "name": "Selin GÜDER"
      },
      {
        "no": 15,
        "studentId": "263909012",
        "name": "Sevilay MUTLU"
      },
      {
        "no": 16,
        "studentId": "251801035",
        "name": "Simay ŞENER"
      },
      {
        "no": 17,
        "studentId": "263909040",
        "name": "Sude DURSUN"
      },
      {
        "no": 18,
        "studentId": "251805067",
        "name": "Umut IRMAK"
      },
      {
        "no": 19,
        "studentId": "261803039",
        "name": "Zeynep Miraç ALAY"
      }
    ]
  },
  {
    "branchCode": "İHS 111",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA12",
    "students": [
      {
        "no": 1,
        "studentId": "253909033",
        "name": "Arife Duygu İZCİ"
      },
      {
        "no": 2,
        "studentId": "261805080",
        "name": "Asil RÜZGAR"
      },
      {
        "no": 3,
        "studentId": "263909015",
        "name": "Azra UĞURUYAR"
      },
      {
        "no": 4,
        "studentId": "261805091",
        "name": "Dersim BİÇİCİ"
      },
      {
        "no": 5,
        "studentId": "263909047",
        "name": "Elanur AKGÜN"
      },
      {
        "no": 6,
        "studentId": "261804051",
        "name": "Emre KUŞ"
      },
      {
        "no": 7,
        "studentId": "261804043",
        "name": "Eylül CANYURT"
      },
      {
        "no": 8,
        "studentId": "251805054",
        "name": "Fırat KAYA"
      },
      {
        "no": 9,
        "studentId": "261801007",
        "name": "Hamiyet Ebrar BULUT"
      },
      {
        "no": 10,
        "studentId": "263909044",
        "name": "İsmail Arda ÖZCOŞAR"
      },
      {
        "no": 11,
        "studentId": "261802033",
        "name": "Mahir CERRAHOĞLU"
      },
      {
        "no": 12,
        "studentId": "171801029",
        "name": "Mehmet Çağrı TEKİN"
      },
      {
        "no": 13,
        "studentId": "263909034",
        "name": "Meryem Nisa DURAN"
      },
      {
        "no": 14,
        "studentId": "261804004",
        "name": "Muhammad SAFAROV"
      },
      {
        "no": 15,
        "studentId": "261803031",
        "name": "Osman ÇİMEN"
      },
      {
        "no": 16,
        "studentId": "261802060",
        "name": "Ömer Faruk ÖZKAN"
      },
      {
        "no": 17,
        "studentId": "261801005",
        "name": "Sena ÖVER"
      },
      {
        "no": 18,
        "studentId": "263909055",
        "name": "Sevilay DENİZ"
      },
      {
        "no": 19,
        "studentId": "253909058",
        "name": "Şamil KARAÇOR"
      },
      {
        "no": 20,
        "studentId": "261802020",
        "name": "Talha YILDIZHAN"
      },
      {
        "no": 21,
        "studentId": "262809099",
        "name": "Yağmur TOGAL"
      }
    ]
  },
  {
    "branchCode": "İHS 112",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA13",
    "students": [
      {
        "no": 1,
        "studentId": "261804049",
        "name": "Abdulhadi SEVDİ"
      },
      {
        "no": 2,
        "studentId": "2511500103",
        "name": "Adil ARSLAN"
      },
      {
        "no": 3,
        "studentId": "261805048",
        "name": "Ahmet Can KURT"
      },
      {
        "no": 4,
        "studentId": "251801050",
        "name": "Elif HAMÇELİK"
      },
      {
        "no": 5,
        "studentId": "261805102",
        "name": "Elif Tuana MENTEŞE"
      },
      {
        "no": 6,
        "studentId": "251802088",
        "name": "Enes ŞENCAN"
      },
      {
        "no": 7,
        "studentId": "261803030",
        "name": "Ensar Said YAMAN"
      },
      {
        "no": 8,
        "studentId": "252809113",
        "name": "Erhun BAŞÇI"
      },
      {
        "no": 9,
        "studentId": "251803072",
        "name": "Furkan CAN"
      },
      {
        "no": 10,
        "studentId": "261801026",
        "name": "Gizem ÇAPOĞLU"
      },
      {
        "no": 11,
        "studentId": "261803052",
        "name": "Hamza Hayati KAYA"
      },
      {
        "no": 12,
        "studentId": "261805067",
        "name": "Hasan Rıdvan YÜKSEK"
      },
      {
        "no": 13,
        "studentId": "253909048",
        "name": "Hilal DURAN"
      },
      {
        "no": 14,
        "studentId": "263909058",
        "name": "Ilgın ULUSOY"
      },
      {
        "no": 15,
        "studentId": "261802045",
        "name": "İbrahim Efe KUTLU"
      },
      {
        "no": 16,
        "studentId": "263909032",
        "name": "İlker Çağan ATEŞ"
      },
      {
        "no": 17,
        "studentId": "261804019",
        "name": "Kaan ATICI"
      },
      {
        "no": 18,
        "studentId": "261803043",
        "name": "Mirbedirhan BEDİRHANOĞLU"
      },
      {
        "no": 19,
        "studentId": "263909061",
        "name": "Neriman Merve YILDIZ"
      },
      {
        "no": 20,
        "studentId": "261805045",
        "name": "Sudenaz KUTLU"
      },
      {
        "no": 21,
        "studentId": "261801033",
        "name": "Sudenaz ULUSOY"
      },
      {
        "no": 22,
        "studentId": "261804092",
        "name": "Şerife BOSTAN"
      },
      {
        "no": 23,
        "studentId": "261805100",
        "name": "Umut Eray EVRENSEL"
      },
      {
        "no": 24,
        "studentId": "263909010",
        "name": "Yağmur YILMAZ"
      },
      {
        "no": 25,
        "studentId": "261805052",
        "name": "Yaşar Özden ARSLAN"
      },
      {
        "no": 26,
        "studentId": "253909077",
        "name": "Yusuf GÜNTAÇ"
      }
    ]
  },
  {
    "branchCode": "İHS 113",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA14",
    "students": [
      {
        "no": 1,
        "studentId": "253909052",
        "name": "Abdullah Kaan AKIMSER"
      },
      {
        "no": 2,
        "studentId": "261804021",
        "name": "Ahmet KAYMAZ"
      },
      {
        "no": 3,
        "studentId": "251803070",
        "name": "Arda TARI"
      },
      {
        "no": 4,
        "studentId": "261804053",
        "name": "Azra Sıla BABACAN"
      },
      {
        "no": 5,
        "studentId": "263909016",
        "name": "Belinay YILDIRIM"
      },
      {
        "no": 6,
        "studentId": "261802085",
        "name": "Berrin CANBAY"
      },
      {
        "no": 7,
        "studentId": "251802067",
        "name": "Cevat YILDIRIM"
      },
      {
        "no": 8,
        "studentId": "261802023",
        "name": "Deniz Erdem ERÜLKÜ"
      },
      {
        "no": 9,
        "studentId": "261801016",
        "name": "Eda DARICI"
      },
      {
        "no": 10,
        "studentId": "261802029",
        "name": "Elif DURSUN"
      },
      {
        "no": 11,
        "studentId": "251802090",
        "name": "Esra İDER"
      },
      {
        "no": 12,
        "studentId": "261802019",
        "name": "Furkan Enes BARIŞ"
      },
      {
        "no": 13,
        "studentId": "261802067",
        "name": "Hasan DENİZ"
      },
      {
        "no": 14,
        "studentId": "261802040",
        "name": "Hikmet Ceren ALTUNTOP"
      },
      {
        "no": 15,
        "studentId": "263909041",
        "name": "Muhammet Can ÇALİŞKAN"
      },
      {
        "no": 16,
        "studentId": "261804038",
        "name": "Muhammet Emin YILDIZ"
      },
      {
        "no": 17,
        "studentId": "261801048",
        "name": "Murat MADUMAROV"
      },
      {
        "no": 18,
        "studentId": "261803048",
        "name": "Ömer GÜNEL"
      },
      {
        "no": 19,
        "studentId": "263909024",
        "name": "Pamuk Gülşen KARATÜRK"
      },
      {
        "no": 20,
        "studentId": "261802025",
        "name": "Said Kutay CIRIT"
      },
      {
        "no": 21,
        "studentId": "261805101",
        "name": "Sultan YILMAZ"
      },
      {
        "no": 22,
        "studentId": "261803037",
        "name": "Yiğit Eren BAKİ"
      },
      {
        "no": 23,
        "studentId": "261803024",
        "name": "Yiğit KABACA"
      },
      {
        "no": 24,
        "studentId": "261802035",
        "name": "Yusuf AL"
      },
      {
        "no": 25,
        "studentId": "253909044",
        "name": "Zeynep SEVER"
      },
      {
        "no": 26,
        "studentId": "261805105",
        "name": "Zişan ARABACI"
      }
    ]
  },
  {
    "branchCode": "İHS 114",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA15",
    "students": [
      {
        "no": 1,
        "studentId": "261802047",
        "name": "Abdulhakim ÖZCAN"
      },
      {
        "no": 2,
        "studentId": "251802093",
        "name": "Arda DEMİR"
      },
      {
        "no": 3,
        "studentId": "261802059",
        "name": "Ayşe Nisa GÜRBÜZ"
      },
      {
        "no": 4,
        "studentId": "263909020",
        "name": "Başak SİLER"
      },
      {
        "no": 5,
        "studentId": "261805049",
        "name": "Berat KOÇ"
      },
      {
        "no": 6,
        "studentId": "261803026",
        "name": "Beren Dilara ÖZCAN"
      },
      {
        "no": 7,
        "studentId": "261801017",
        "name": "Cemre Hatice GARİP"
      },
      {
        "no": 8,
        "studentId": "261805078",
        "name": "Çınar ALIR"
      },
      {
        "no": 9,
        "studentId": "263909045",
        "name": "Eda Nur ÜSTEBAY"
      },
      {
        "no": 10,
        "studentId": "251804074",
        "name": "Efe YÖNT"
      },
      {
        "no": 11,
        "studentId": "251804116",
        "name": "Eren ÇELİK"
      },
      {
        "no": 12,
        "studentId": "261805059",
        "name": "Eren ÇİRİŞ"
      },
      {
        "no": 13,
        "studentId": "261802044",
        "name": "Eylül Bilge IŞIK"
      },
      {
        "no": 14,
        "studentId": "251802098",
        "name": "Gökşen ŞAHİNBAY"
      },
      {
        "no": 15,
        "studentId": "261804034",
        "name": "Gülsu BOZKURT"
      },
      {
        "no": 16,
        "studentId": "261802084",
        "name": "Habibe Azra AL"
      },
      {
        "no": 17,
        "studentId": "261805041",
        "name": "Hakkı Enes DAMAR"
      },
      {
        "no": 18,
        "studentId": "261804065",
        "name": "Halil Asaf KÖKEN"
      },
      {
        "no": 19,
        "studentId": "251802089",
        "name": "Muhammet Sezer BOZKUŞ"
      },
      {
        "no": 20,
        "studentId": "261803034",
        "name": "Müslüm ERİŞMİŞ"
      },
      {
        "no": 21,
        "studentId": "261805082",
        "name": "Rana Eylül GÜLERYÜZ"
      },
      {
        "no": 22,
        "studentId": "261802034",
        "name": "Serhat AŞKER"
      },
      {
        "no": 23,
        "studentId": "261801047",
        "name": "Şüheda İSTEK"
      },
      {
        "no": 24,
        "studentId": "263909036",
        "name": "Tuğçe AKÇAY"
      },
      {
        "no": 25,
        "studentId": "262809068",
        "name": "Yeliz KAYA"
      },
      {
        "no": 26,
        "studentId": "241805058",
        "name": "Yiğit Eren BUDAK"
      },
      {
        "no": 27,
        "studentId": "261805103",
        "name": "Yusuf Emir ÇALIŞ"
      }
    ]
  },
  {
    "branchCode": "İHS 115",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA16",
    "students": [
      {
        "no": 1,
        "studentId": "261802042",
        "name": "Adnan Burak ESER"
      },
      {
        "no": 2,
        "studentId": "261802071",
        "name": "Ali Deniz AKTAŞ"
      },
      {
        "no": 3,
        "studentId": "263909014",
        "name": "Alperen AVŞAR"
      },
      {
        "no": 4,
        "studentId": "263909019",
        "name": "Alperen Burak AYDIN"
      },
      {
        "no": 5,
        "studentId": "261803047",
        "name": "Berkay Mahmut ŞEN (Kaydı Silindi)"
      },
      {
        "no": 6,
        "studentId": "263909052",
        "name": "Ecenaz BALI"
      },
      {
        "no": 7,
        "studentId": "261803027",
        "name": "Elif DODAK"
      },
      {
        "no": 8,
        "studentId": "261805083",
        "name": "Ersin AKBAŞ"
      },
      {
        "no": 9,
        "studentId": "251803057",
        "name": "Ferat EKİNCİ"
      },
      {
        "no": 10,
        "studentId": "262809101",
        "name": "Gamze BALCI"
      },
      {
        "no": 11,
        "studentId": "2411500107",
        "name": "Gizem KIRÇIL"
      },
      {
        "no": 12,
        "studentId": "261801027",
        "name": "Gülcansu ATMACA"
      },
      {
        "no": 13,
        "studentId": "261804070",
        "name": "Halime ÇİFTÇİ"
      },
      {
        "no": 14,
        "studentId": "261805113",
        "name": "Hüseyin İŞKAR"
      },
      {
        "no": 15,
        "studentId": "261801030",
        "name": "Irmak Atiye İŞEL"
      },
      {
        "no": 16,
        "studentId": "261805033",
        "name": "İlayda DUYMAZ"
      },
      {
        "no": 17,
        "studentId": "241801066",
        "name": "Mesut Can SEVSARI (Kaydı Silindi)"
      },
      {
        "no": 18,
        "studentId": "261805028",
        "name": "Muhammet Melih YETİM"
      },
      {
        "no": 19,
        "studentId": "261802016",
        "name": "Muhammet Mustafa DEMİR"
      },
      {
        "no": 20,
        "studentId": "241802028",
        "name": "Ömer Faruk AYDIN"
      },
      {
        "no": 21,
        "studentId": "241801091",
        "name": "Rabia Sena ERDOĞAN (Kaydı Silindi)"
      },
      {
        "no": 22,
        "studentId": "251802095",
        "name": "Ramazan Umut TAYINLAMAK"
      },
      {
        "no": 23,
        "studentId": "251804102",
        "name": "Ravza SEPETÇİ"
      },
      {
        "no": 24,
        "studentId": "263909029",
        "name": "Sevil ÇİNE"
      },
      {
        "no": 25,
        "studentId": "261805095",
        "name": "Uğur EROĞLU"
      },
      {
        "no": 26,
        "studentId": "261803050",
        "name": "Umut ÖRDEK"
      },
      {
        "no": 27,
        "studentId": "261803044",
        "name": "Yiğit ILIKSU"
      },
      {
        "no": 28,
        "studentId": "261804041",
        "name": "Yusuf Metehan KUBİLAY"
      }
    ]
  },
  {
    "branchCode": "İHS 116",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA17",
    "students": [
      {
        "no": 1,
        "studentId": "261803035",
        "name": "Anıl ÇİFTÇİ"
      },
      {
        "no": 2,
        "studentId": "261801018",
        "name": "Ayça ÖZBAK"
      },
      {
        "no": 3,
        "studentId": "263909017",
        "name": "Azra Nur REYHAN"
      },
      {
        "no": 4,
        "studentId": "251802070",
        "name": "Berat KÖK"
      },
      {
        "no": 5,
        "studentId": "263909009",
        "name": "Buşra DURSUN"
      },
      {
        "no": 6,
        "studentId": "261805093",
        "name": "Çağan Doruk BALKIS"
      },
      {
        "no": 7,
        "studentId": "2311900102",
        "name": "Çağrı BİNGÖL"
      },
      {
        "no": 8,
        "studentId": "261805070",
        "name": "Deniz DEMİR"
      },
      {
        "no": 9,
        "studentId": "261803060",
        "name": "Dilara Nur GÖMÜK"
      },
      {
        "no": 10,
        "studentId": "262809096",
        "name": "Elif Damla ASLAN"
      },
      {
        "no": 11,
        "studentId": "251804052",
        "name": "Eşref BAĞCİ"
      },
      {
        "no": 12,
        "studentId": "171804074",
        "name": "Hasan YILDIZ"
      },
      {
        "no": 13,
        "studentId": "261804036",
        "name": "İbrahim Halil DÜZ"
      },
      {
        "no": 14,
        "studentId": "231804105",
        "name": "Muhammed HAMMADİ"
      },
      {
        "no": 15,
        "studentId": "261803025",
        "name": "Muhammed Yasin YAŞLI"
      },
      {
        "no": 16,
        "studentId": "261804089",
        "name": "Muhammed Yusuf ÖZKOÇAK"
      },
      {
        "no": 17,
        "studentId": "261803051",
        "name": "Muhammed Yusuf ŞİŞMAN"
      },
      {
        "no": 18,
        "studentId": "261805121",
        "name": "Muhammet Emin DUMAN"
      },
      {
        "no": 19,
        "studentId": "261803042",
        "name": "Musa AKBURAK"
      },
      {
        "no": 20,
        "studentId": "241804046",
        "name": "Oğuz Can YILMAZLAR"
      },
      {
        "no": 21,
        "studentId": "263909042",
        "name": "Selin CERRAHOĞLU"
      },
      {
        "no": 22,
        "studentId": "261801011",
        "name": "Selin ERTEN"
      },
      {
        "no": 23,
        "studentId": "251802059",
        "name": "Süleyman KAYA"
      },
      {
        "no": 24,
        "studentId": "263909028",
        "name": "Şadiye BOLAT"
      },
      {
        "no": 25,
        "studentId": "261805077",
        "name": "Ümeyir Nasrullah ARDİL"
      },
      {
        "no": 26,
        "studentId": "261805069",
        "name": "Yakup SAĞLAM"
      },
      {
        "no": 27,
        "studentId": "253909050",
        "name": "Yusuf İMEN"
      },
      {
        "no": 28,
        "studentId": "263909056",
        "name": "Zeynep Gül YILMAZ"
      }
    ]
  },
  {
    "branchCode": "İHS 117",
    "program": "İHS",
    "courseName": "YD001 - İngilizce Hazırlık Sınıfı",
    "obisCode": "AA18",
    "students": [
      {
        "no": 1,
        "studentId": "263909023",
        "name": "Ahmet DOĞAR"
      },
      {
        "no": 2,
        "studentId": "251804051",
        "name": "Ali CİNGÖZ"
      },
      {
        "no": 3,
        "studentId": "253909088",
        "name": "Amıl ASGAROV"
      },
      {
        "no": 4,
        "studentId": "261802086",
        "name": "Arda İDE"
      },
      {
        "no": 5,
        "studentId": "251804100",
        "name": "Ayhan FENNİ"
      },
      {
        "no": 6,
        "studentId": "263909035",
        "name": "Ayşegül KÜÇÜK"
      },
      {
        "no": 7,
        "studentId": "261803023",
        "name": "Ayşenur DEDE"
      },
      {
        "no": 8,
        "studentId": "261802049",
        "name": "Ceyla ŞEVİK"
      },
      {
        "no": 9,
        "studentId": "261803032",
        "name": "Deniz AKTARLİ"
      },
      {
        "no": 10,
        "studentId": "261804028",
        "name": "Emrullah ÇELİK"
      },
      {
        "no": 11,
        "studentId": "261801015",
        "name": "Esra Gönül HÜSNÜOĞLU"
      },
      {
        "no": 12,
        "studentId": "251804067",
        "name": "Ferhat SARSILMAZ"
      },
      {
        "no": 13,
        "studentId": "263909039",
        "name": "İzel OLGUN"
      },
      {
        "no": 14,
        "studentId": "261804029",
        "name": "Kebir SAVAÇ"
      },
      {
        "no": 15,
        "studentId": "263909053",
        "name": "Medine ÖZTÜRK"
      },
      {
        "no": 16,
        "studentId": "263909049",
        "name": "Meryem TELİMGÜN"
      },
      {
        "no": 17,
        "studentId": "263909027",
        "name": "Miraç TOPÇU"
      },
      {
        "no": 18,
        "studentId": "251803065",
        "name": "Muhammet UĞUR"
      },
      {
        "no": 19,
        "studentId": "261804091",
        "name": "Mustafa ÜLKÜMEN"
      },
      {
        "no": 20,
        "studentId": "261805084",
        "name": "Nisa ÖZMEN"
      },
      {
        "no": 21,
        "studentId": "261801025",
        "name": "Sahra ÖZKAYA"
      },
      {
        "no": 22,
        "studentId": "261805079",
        "name": "Sinan KOÇYİĞİT"
      },
      {
        "no": 23,
        "studentId": "261801037",
        "name": "Sinem YURTTAŞ"
      },
      {
        "no": 24,
        "studentId": "261801019",
        "name": "Sümeyra Saadet KARAKUŞ"
      },
      {
        "no": 25,
        "studentId": "251801073",
        "name": "Tarık GÜMÜŞ"
      },
      {
        "no": 26,
        "studentId": "261802064",
        "name": "Uğur BERKCAN"
      },
      {
        "no": 27,
        "studentId": "261805081",
        "name": "Ülkü Ecrin ENTÜRK"
      },
      {
        "no": 28,
        "studentId": "261805065",
        "name": "Zeynep YARDIM"
      }
    ]
  }
];
