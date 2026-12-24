/**
 * ADÜ YDYO Portal — Sınav Ses Dosyası Yükleme (Google Apps Script Web App)
 * Google Drive Resumable Upload destekli (100 MB+ arşivler için doğrudan Drive aktarımı)
 *
 * Kurulum / Güncelleme (~1 Dakika):
 * 1. https://script.google.com adresine `rkorkut@gmail.com` ile girin.
 * 2. Bu dosyanın tüm içeriğini yapıştırıp kaydedin.
 * 3. "Dağıt (Deploy)" -> "Dağıtımları yönet (Manage deployments)" -> Kalem simgesi -> "Yeni sürüm"
 *    (veya ilk kez kuruyorsanız "Yeni dağıtım" -> Tür: "Web uygulaması",
 *     Çalıştır: "Ben (rkorkut@gmail.com)", Erişim: "Herkes").
 * 4. İlk kez yayınlarken Drive ve harici istek (UrlFetchApp) izinlerini onaylayın.
 * 5. Oluşan `/exec` URL'sini portalda "Drive Köprü Ayarı" alanına yapıştırın.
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

function resolveTargetFolder(data) {
  const examType = data.examType || 'sozlu-sinav';
  const academicYear = data.academicYear || '2026-2027';
  const subFolderName = data.subFolder || '';
  const branch = data.branch || '';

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

  return {
    folder: targetFolder,
    folderPath: ['ses', examType, academicYear, subFolderName, branch].filter(Boolean).join('/'),
  };
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: 'ADU YDYO Ses Arşivi Yükleme Köprüsü (Resumable Upload v2)',
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const action = data.action || 'legacyBase64';

    // 1) Resumable Upload oturumu başlat (100 MB+ doğrudan tarayıcı -> Drive yüklemesi)
    if (action === 'initUpload') {
      const resolved = resolveTargetFolder(data);
      const fileName = data.fileName || ('sinav-arsiv-' + Date.now() + '.zip');
      const mimeType = data.mimeType || 'application/zip';
      const origin = data.origin || '*';

      const headers = {
        Authorization: 'Bearer ' + ScriptApp.getOAuthToken(),
        'Content-Type': 'application/json; charset=UTF-8',
        'X-Upload-Content-Type': mimeType,
      };
      if (origin && origin !== '*') {
        headers.Origin = origin;
      }
      if (data.fileSize) {
        headers['X-Upload-Content-Length'] = String(data.fileSize);
      }

      const initResp = UrlFetchApp.fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable',
        {
          method: 'post',
          headers: headers,
          payload: JSON.stringify({
            name: fileName,
            parents: [resolved.folder.getId()],
          }),
          muteHttpExceptions: true,
        }
      );

      const code = initResp.getResponseCode();
      if (code < 200 || code >= 300) {
        throw new Error('Drive yükleme oturumu başlatılamadı (HTTP ' + code + '): ' + initResp.getContentText());
      }

      const respHeaders = initResp.getAllHeaders();
      const uploadUrl = respHeaders.Location || respHeaders.location;
      if (!uploadUrl) {
        throw new Error('Drive yükleme oturum adresi (Location) alınamadı.');
      }

      return jsonResponse({
        ok: true,
        uploadUrl: uploadUrl,
        folderUrl: resolved.folder.getUrl(),
        folderPath: resolved.folderPath,
      });
    }

    // 2) Yüklenen dosyaya linkle görüntüleme izni ver ve URL'leri döndür
    if (action === 'finalizeUpload') {
      const fileId = data.fileId;
      if (!fileId) {
        throw new Error('fileId eksik.');
      }
      const file = DriveApp.getFileById(fileId);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

      return jsonResponse({
        ok: true,
        fileId: fileId,
        viewUrl: 'https://drive.google.com/file/d/' + fileId + '/view',
        streamUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
      });
    }

    // 3) Geriye dönük Base64 desteği (küçük dosyalar için)
    const base64Data = data.base64Data || '';
    if (!base64Data) {
      throw new Error('Dosya içeriği boş.');
    }

    const resolved = resolveTargetFolder(data);
    const fileName = data.fileName || ('sinav-arsiv-' + Date.now() + '.zip');
    const mimeType = data.mimeType || 'application/zip';

    const bytes = Utilities.base64Decode(base64Data);
    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const createdFile = resolved.folder.createFile(blob);
    createdFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    const fileId = createdFile.getId();
    return jsonResponse({
      ok: true,
      fileId: fileId,
      viewUrl: 'https://drive.google.com/file/d/' + fileId + '/view',
      streamUrl: 'https://drive.google.com/uc?export=download&id=' + fileId,
      folderUrl: resolved.folder.getUrl(),
      folderPath: resolved.folderPath,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  }
}
