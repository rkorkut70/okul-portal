/**
 * ADÜ YDYO Portal — Sınav Ses Dosyası Yükleme (Google Apps Script Web App)
 *
 * Kurulum (Tek Seferlik — ~1 Dakika):
 * 1. https://script.google.com adresine `rkorkut@gmail.com` ile girin ve "Yeni Proje" oluşturun.
 * 2. Bu dosyanın tüm içeriğini yapıştırıp kaydedin.
 * 3. Sağ üstten "Dağıt (Deploy)" -> "Yeni dağıtım (New deployment)" seçin.
 * 4. Tür: "Web uygulaması (Web app)"
 *    - Şu şekilde çalıştır (Execute as): "Ben (Me - rkorkut@gmail.com)"
 *    - Erişimi olanlar (Who has access): "Herkes (Anyone)"
 * 5. Oluşan Web App URL'sini (https://script.google.com/macros/s/.../exec) kopyalayıp
 *    portalda "Sınav Ses Dosyası Yükleme" -> "Yönetici Drive Bağlantı Ayarı" alanına yapıştırın.
 */

const SES_ROOT_FOLDER_ID = '1VS8IjWLVlyGLz5aP6OGvu8UlTd69M6gN';

const EXAM_ROOT_FOLDERS = {
  'ara-sinav': '16xK9lIDIDyjdROxVLsYH3kGiv2zDxQiE', // ses/ara sinav
  final: '1uGcDoPKA8B85ZxwhFGAsRgptPinpRhs_',       // ses/final
  quiz: '1y3ScLf6VKYayAtWIz73udfMz5WaC4CJo',        // ses/quiz
  'sozlu-sinav': '1kCh7oroRWUS-VmegbWIm42gUgt0SdIIv', // ses/sozlu sinav
  ydys: '1zGb6YJgeD0HnFeHbGflddVaR91O3I1uy',        // ses/ydys
};

function getOrCreateSubfolder(parentFolder, name) {
  const cleanName = String(name || '').trim();
  if (!cleanName) return parentFolder;
  const iter = parentFolder.getFoldersByName(cleanName);
  if (iter.hasNext()) {
    return iter.next();
  }
  return parentFolder.createFolder(cleanName);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'ADU YDYO Ses Dosyası Yükleme Köprüsü' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const examType = data.examType || 'sozlu-sinav';
    const academicYear = data.academicYear || '2026-2027';
    const subFolderName = data.subFolder || '';
    const branch = data.branch || '';
    const fileName = data.fileName || ('sinav-arsiv-' + Date.now() + '.zip');
    const mimeType = data.mimeType || 'application/zip';
    const base64Data = data.base64Data || '';

    if (!base64Data) {
      throw new Error('Ses dosyası içeriği boş.');
    }

    const rootId = EXAM_ROOT_FOLDERS[examType] || SES_ROOT_FOLDER_ID;
    let targetFolder = DriveApp.getFolderById(rootId);

    if (academicYear) {
      targetFolder = getOrCreateSubfolder(targetFolder, academicYear);
    }
    if (subFolderName) {
      targetFolder = getOrCreateSubfolder(targetFolder, subFolderName);
    }
    if (branch) {
      targetFolder = getOrCreateSubfolder(targetFolder, branch);
    }

    const bytes = Utilities.base64Decode(base64Data);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const createdFile = targetFolder.createFile(blob);

    // Kurumsal linkle dinlenebilmesi için linkle görüntüleme izni
    createdFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    const fileId = createdFile.getId();
    const viewUrl = 'https://drive.google.com/file/d/' + fileId + '/view';
    const streamUrl = 'https://drive.google.com/uc?export=download&id=' + fileId;

    return ContentService
      .createTextOutput(
        JSON.stringify({
          ok: true,
          fileId: fileId,
          viewUrl: viewUrl,
          streamUrl: streamUrl,
          folderUrl: targetFolder.getUrl(),
          folderPath: ['ses', examType, academicYear, subFolderName, branch].filter(Boolean).join('/'),
        })
      )
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(
        JSON.stringify({
          ok: false,
          error: err && err.message ? err.message : String(err),
        })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}
