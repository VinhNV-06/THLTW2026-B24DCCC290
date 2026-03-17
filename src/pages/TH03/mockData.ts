import { StaffItem, ServiceItem, AppointmentItem, ReviewItem } from './types';

export const initialStaff: StaffItem[] = [
  {
    id: 1,
    name: 'Vinh NV',
    role: 'Senior Stylist',
    workingDays: ['Mon', 'Wed', 'Fri', 'Sun'],
    startTime: '08:00',
    endTime: '18:00',
    maxCustomersPerDay: 5,
    rating: 4.8
  },
  {
    id: 2,
    name: 'Lien-06',
    role: 'Skin Care Specialist',
    workingDays: ['Tue', 'Thu', 'Sat'],
    startTime: '09:00',
    endTime: '20:00',
    maxCustomersPerDay: 3,
    rating: 5.0
  },
  {
    id: 3,
    name: 'Trần Hoàng',
    role: 'Technician',
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    startTime: '08:00',
    endTime: '17:00',
    maxCustomersPerDay: 8,
    rating: 4.5
  }
];

export const initialServices: ServiceItem[] = [
  {
    id: 101,
    name: 'Combo Cắt Tóc & Gội Đầu',
    price: 250000,
    duration: 45,
    description: 'Bao gồm cắt tạo kiểu, gội massage và sấy tạo hình.'
  },
  {
    id: 102,
    name: 'Massage Mặt Chuyên Sâu',
    price: 600000,
    duration: 60,
    description: 'Liệu trình trẻ hóa làn da bằng tinh chất tự nhiên.'
  },
  {
    id: 103,
    name: 'Sửa Chữa Thiết Bị Gia Dụng',
    price: 300000,
    duration: 90,
    description: 'Kiểm tra và khắc phục các lỗi cơ bản tại chỗ.'
  }
];

export const initialAppointments: AppointmentItem[] = [
  {
    id: 1,
    customerName: 'Nguyễn Văn An',
    serviceId: 101,
    staffId: 1,
    date: '2026-03-17',
    startTime: '09:00',
    status: 'completed'
  },
  {
    id: 2,
    customerName: 'Lê Thị Bình',
    serviceId: 102,
    staffId: 2,
    date: '2026-03-17',
    startTime: '10:30',
    status: 'pending'
  },
  {
    id: 3,
    customerName: 'Phạm Minh Cường',
    serviceId: 103,
    staffId: 3,
    date: '2026-03-18',
    startTime: '14:00',
    status: 'confirmed'
  }
];

export const initialReviews: ReviewItem[] = [
  {
    id: 1,
    appointmentId: 1,
    staffId: 1,
    rating: 5,
    comment: 'Anh Vinh cắt rất có tâm, chắc chắn sẽ quay lại!',
    reply: 'Cảm ơn bạn An đã ủng hộ mình nhé!',
    createdAt: '2026-03-17'
  },
  {
    id: 2,
    appointmentId: 4, 
    staffId: 2,
    rating: 4,
    comment: 'Dịch vụ spa rất tốt nhưng đợi hơi lâu một chút.',
    createdAt: '2026-03-15'
  }
];