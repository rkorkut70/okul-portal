from sync_school_data import sync_school_data
from sync_student_lists import sync_student_lists
from sync_academic_calendar import sync_academic_calendar
from sync_exam_schedules import sync_exam_schedules
from sync_unit_logos import sync_unit_logos


if __name__ == '__main__':
    sync_school_data()
    sync_student_lists()
    sync_academic_calendar()
    sync_exam_schedules()
    sync_unit_logos()
    print('Tüm docs/ veri kaynakları başarıyla senkronize edildi!')
