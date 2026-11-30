import React, { useMemo, useState } from 'react';
import { GraduationCap, Search, Download, Users, ShieldAlert } from 'lucide-react';
import { BRANCH_STUDENT_LISTS } from '../../data/studentListsData';

type ProgramFilter = 'ALL' | 'AHS' | 'FHS' | 'İHS';

export const AdminStudentListsTab: React.FC = () => {
  const [programFilter, setProgramFilter] = useState<ProgramFilter>('ALL');
  const [selectedBranchCode, setSelectedBranchCode] = useState<string>(
    BRANCH_STUDENT_LISTS[0]?.branchCode || ''
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBranches = useMemo(() => {
    if (programFilter === 'ALL') return BRANCH_STUDENT_LISTS;
    return BRANCH_STUDENT_LISTS.filter((b) => b.program === programFilter);
  }, [programFilter]);

  const activeBranch = useMemo(() => {
    return (
      filteredBranches.find((b) => b.branchCode === selectedBranchCode) ||
      filteredBranches[0] ||
      null
    );
  }, [filteredBranches, selectedBranchCode]);

  const globalSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matches: { branchCode: string; obisCode: string; no: number; studentId: string; name: string }[] = [];
    for (const branch of filteredBranches) {
      for (const st of branch.students) {
        if (
          st.name.toLowerCase().includes(q) ||
          st.studentId.toLowerCase().includes(q) ||
          branch.branchCode.toLowerCase().includes(q)
        ) {
          matches.push({
            branchCode: branch.branchCode,
            obisCode: branch.obisCode,
            no: st.no,
            studentId: st.studentId,
            name: st.name,
          });
        }
      }
    }
    return matches;
  }, [filteredBranches, searchQuery]);

  const totalStudents = useMemo(
    () => filteredBranches.reduce((sum, b) => sum + b.students.length, 0),
    [filteredBranches]
  );

  const handleExportBranchCsv = () => {
    if (!activeBranch) return;
    const headers = ['Sıra', 'Şube', 'OBİS Şube', 'Öğrenci No', 'Ad Soyad'];
    const rows = activeBranch.students.map((s) => [
      s.no,
      activeBranch.branchCode,
      activeBranch.obisCode,
      s.studentId,
      s.name,
    ]);
    const csv =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeBranch.branchCode.replace(/\s+/g, '_')}_ogrenci_listesi.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Üst Bilgi & Program Filtresi */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  Hazırlık Şubeleri Öğrenci Listeleri
                </h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                  <ShieldAlert className="w-3 h-3" /> Yalnızca Admin
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {filteredBranches.length} şube • Toplam {totalStudents} öğrenci (AHS, FHS, İHS).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['ALL', 'AHS', 'FHS', 'İHS'] as ProgramFilter[]).map((prog) => {
              const count =
                prog === 'ALL'
                  ? BRANCH_STUDENT_LISTS.length
                  : BRANCH_STUDENT_LISTS.filter((b) => b.program === prog).length;
              const isSelected = programFilter === prog;
              return (
                <button
                  key={prog}
                  type="button"
                  onClick={() => {
                    setProgramFilter(prog);
                    setSearchQuery('');
                  }}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95 ${
                    isSelected
                      ? 'bg-[#0f2942] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {prog === 'ALL' ? `Tümü (${count})` : `${prog} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Arama Çubuğu */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tüm şubelerde öğrenci adı, öğrenci no veya şube kodu ara (ör. 262809, Ahmet, İHS 105)..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2942]/20"
          />
        </div>

        {/* Şube Seçici Haplar */}
        {!globalSearchMatches && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {filteredBranches.map((branch) => {
              const isCurrent = activeBranch?.branchCode === branch.branchCode;
              return (
                <button
                  key={branch.branchCode}
                  type="button"
                  onClick={() => setSelectedBranchCode(branch.branchCode)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer active:scale-95 ${
                    isCurrent
                      ? 'bg-blue-50 text-blue-900 border-blue-300 font-bold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {branch.branchCode}{' '}
                  <span className="text-[10px] opacity-75">({branch.students.length})</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Arama Sonuçları veya Seçili Şube Listesi */}
      {globalSearchMatches ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">
              Arama Sonuçları ({globalSearchMatches.length} öğrenci)
            </span>
          </div>
          {globalSearchMatches.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Aramanızla eşleşen öğrenci bulunamadı.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
              {globalSearchMatches.map((m, idx) => (
                <div
                  key={`${m.branchCode}-${m.studentId}-${idx}`}
                  className="px-4 py-3 flex items-center justify-between gap-3 text-xs hover:bg-slate-50/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 shrink-0">
                      {m.branchCode}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-slate-900 truncate">{m.name}</div>
                      <div className="text-[11px] font-mono text-slate-500">{m.studentId}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">Sıra #{m.no}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        activeBranch && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-black text-slate-900">
                    {activeBranch.branchCode}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    OBİS: {activeBranch.obisCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    <Users className="w-3 h-3" /> {activeBranch.students.length} Öğrenci
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{activeBranch.courseName}</p>
              </div>

              <button
                type="button"
                onClick={handleExportBranchCsv}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition active:scale-95 cursor-pointer self-start sm:self-auto"
              >
                <Download className="w-4 h-4" />
                <span>CSV İndir</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-4 w-14">#</th>
                    <th className="py-3 px-4">Öğrenci No</th>
                    <th className="py-3 px-4">Ad Soyad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activeBranch.students.map((st) => (
                    <tr key={st.studentId} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-2.5 px-4 text-slate-400 font-semibold">{st.no}</td>
                      <td className="py-2.5 px-4 font-mono font-semibold text-slate-700">
                        {st.studentId}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-900">{st.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}
    </div>
  );
};
