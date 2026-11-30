import glob
import json
import os
import openpyxl


def sync_student_lists():
    files = sorted(glob.glob('docs/sinif_listeleri/*.xlsx'))
    result = []
    total_students = 0

    for f in files:
        base = os.path.splitext(os.path.basename(f))[0]
        parts = base.split()
        prog = parts[0] if parts else 'GENEL'
        if prog not in ('AHS', 'FHS', 'İHS'):
            continue

        wb = openpyxl.load_workbook(f, data_only=True)
        ws = wb.active
        course = str(ws.cell(5, 2).value or '').strip()
        obis = str(ws.cell(5, 10).value or '').strip()
        students = []

        for r in range(9, ws.max_row + 1):
            idx = ws.cell(r, 2).value
            sid = ws.cell(r, 3).value
            name = ws.cell(r, 5).value
            if idx is not None and sid is not None and name is not None:
                students.append({
                    'no': int(idx),
                    'studentId': str(sid).strip(),
                    'name': ' '.join(str(name).strip().split()),
                })

        total_students += len(students)
        result.append({
            'branchCode': base,
            'program': prog,
            'courseName': course,
            'obisCode': obis,
            'students': students,
        })

    ts_content = (
        '// Bu dosya docs/sinif_listeleri/*.xlsx dosyalarından scripts/sync_student_lists.py ile otomatik üretilmiştir.\n'
        'export interface StudentRecord {\n'
        '  no: number;\n'
        '  studentId: string;\n'
        '  name: string;\n'
        '}\n\n'
        'export interface BranchStudentList {\n'
        '  branchCode: string;\n'
        "  program: 'AHS' | 'FHS' | 'İHS';\n"
        '  courseName: string;\n'
        '  obisCode: string;\n'
        '  students: StudentRecord[];\n'
        '}\n\n'
        f'export const BRANCH_STUDENT_LISTS: BranchStudentList[] = {json.dumps(result, ensure_ascii=False, indent=2)};\n'
    )

    with open('src/data/studentListsData.ts', 'w', encoding='utf-8') as fp:
        fp.write(ts_content)

    print(f'src/data/studentListsData.ts güncellendi: {len(result)} şube, {total_students} öğrenci.')


if __name__ == '__main__':
    sync_student_lists()
