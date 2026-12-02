import React, { useEffect, useState } from 'react';
import { FileText, Download, ExternalLink, Calendar, UserCheck } from 'lucide-react';
import { getPortalUnitDocuments, PORTAL_CONFIG_EVENT } from '../../utils/portalConfig';
import { formatTurkishDate } from '../../utils/dateFormat';
import type { UnitDocument } from '../../types';

interface UnitUploadedDocsSectionProps {
  unitId: string;
  unitCode: string;
}

export const UnitUploadedDocsSection: React.FC<UnitUploadedDocsSectionProps> = ({
  unitId,
  unitCode,
}) => {
  const [docs, setDocs] = useState<UnitDocument[]>(() =>
    getPortalUnitDocuments().filter((d) => d.unitId === unitId || d.unitCode === unitCode)
  );

  useEffect(() => {
    const sync = () => {
      setDocs(
        getPortalUnitDocuments().filter((d) => d.unitId === unitId || d.unitCode === unitCode)
      );
    };
    sync();
    window.addEventListener(PORTAL_CONFIG_EVENT, sync);
    return () => window.removeEventListener(PORTAL_CONFIG_EVENT, sync);
  }, [unitId, unitCode]);

  if (docs.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-black text-slate-900">
              Birim Sorumlusu Tarafından Eklenen Belgeler
            </h3>
            <p className="text-[11px] text-slate-500">
              {unitCode} birimine doğrudan yüklenen güncel dosya ve bağlantılar ({docs.length})
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {docs.map((doc) => {
          const href = doc.dataUrl || doc.externalUrl || '#';
          const isLocal = Boolean(doc.dataUrl);
          return (
            <div
              key={doc.id}
              className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:border-blue-300 transition flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                    {doc.category}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-slate-600 border border-slate-200">
                    {doc.fileSize}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 break-words">
                  {doc.title}
                </h4>
                {doc.description && (
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {doc.description}
                  </p>
                )}
              </div>

              <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1 truncate">
                    <UserCheck className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{doc.uploadedBy}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{formatTurkishDate(doc.uploadedAt.slice(0, 10))}</span>
                  </div>
                </div>

                <a
                  href={href}
                  download={isLocal ? doc.fileName : undefined}
                  target={isLocal ? undefined : '_blank'}
                  rel={isLocal ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0f2942] hover:bg-blue-800 text-white text-xs font-bold transition active:scale-95 shrink-0"
                >
                  {isLocal ? (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>İndir</span>
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Aç</span>
                    </>
                  )}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
