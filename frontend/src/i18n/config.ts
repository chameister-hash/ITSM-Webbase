import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      'dashboard': 'Dashboard',
      'calendar': 'Calendar',
      'changes': 'Changes',
      'kpis': 'KPI Analytics',
      'cost': 'Cost Allocation',
      'admin': 'Admin Console',
      'login': 'Login',
      'logout': 'Logout',
      'search': 'Search changes...',
      'changeOfTheDay': 'Change of the Day',
      'successRate': 'Success Rate',
      'failedPercent': 'Failed %',
      'backoutPercent': 'Backout %',
      'emergencyPercent': 'Emergency %',
      'unplannedDowntime': 'Unplanned Downtime',
      'changesCausingIncidents': 'Changes Causing Incidents',
      'cabPending': 'CAB Pending',
      'freezeCompliance': 'Freeze Violations',
      'service': 'Service',
      'site': 'Site',
      'type': 'Type',
      'risk': 'Risk',
      'status': 'Status',
      'owner': 'Owner',
      'planStart': 'Plan Start',
      'planEnd': 'Plan End',
      'export': 'Export',
      'filters': 'Filters',
      'clearFilters': 'Clear Filters',
      'apply': 'Apply',
    },
  },
  th: {
    translation: {
      'dashboard': 'แดชบอร์ด',
      'calendar': 'ปฏิทิน',
      'changes': 'การเปลี่ยนแปลง',
      'kpis': 'วิเคราะห์ KPI',
      'cost': 'การจัดสรรต้นทุน',
      'admin': 'ระบบจัดการ',
      'login': 'เข้าสู่ระบบ',
      'logout': 'ออกจากระบบ',
      'search': 'ค้นหาการเปลี่ยนแปลง...',
      'changeOfTheDay': 'การเปลี่ยนแปลงประจำวัน',
      'successRate': 'อัตราความสำเร็จ',
      'failedPercent': '% ล้มเหลว',
      'backoutPercent': '% ถอยกลับ',
      'emergencyPercent': '% ฉุกเฉิน',
      'unplannedDowntime': 'เวลาหยุดไม่ได้วางแผน',
      'changesCausingIncidents': 'การเปลี่ยนแปลงที่ทำให้เกิดเหตุการณ์',
      'cabPending': 'รอ CAB อนุมัติ',
      'freezeCompliance': 'ละเมิดช่วงหยุด',
      'service': 'บริการ',
      'site': 'ไซต์',
      'type': 'ประเภท',
      'risk': 'ความเสี่ยง',
      'status': 'สถานะ',
      'owner': 'เจ้าของ',
      'planStart': 'เริ่มตามแผน',
      'planEnd': 'สิ้นสุดตามแผน',
      'export': 'ส่งออก',
      'filters': 'ตัวกรอง',
      'clearFilters': 'ล้างตัวกรอง',
      'apply': 'ใช้งาน',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
