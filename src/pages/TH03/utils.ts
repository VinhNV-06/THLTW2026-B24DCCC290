import { AppointmentItem, StaffItem } from './types';

export const checkBookingLogic = (
  newBooking: Partial<AppointmentItem>,
  allAppointments: AppointmentItem[],
  staffList: StaffItem[]
): string | null => {
  const isDuplicate = allAppointments.some(ap => 
    ap.staffId === newBooking.staffId && 
    ap.date === newBooking.date && 
    ap.startTime === newBooking.startTime &&
    ap.status !== 'cancelled'
  );
  if (isDuplicate) return "Nhân viên đã có lịch vào khung giờ này!";
  const staff = staffList.find(s => s.id === newBooking.staffId);
  if (!staff) return "Không tìm thấy nhân viên!";

  const countInDay = allAppointments.filter(ap => 
    ap.staffId === newBooking.staffId && 
    ap.date === newBooking.date && 
    ap.status !== 'cancelled'
  ).length;

  if (countInDay >= staff.maxCustomersPerDay) {
    return `Nhân viên này đã đạt giới hạn ${staff.maxCustomersPerDay} khách/ngày!`;
  }

  return null;
};