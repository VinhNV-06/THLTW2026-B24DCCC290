import { Course, CourseStatus, Lecturer } from './types';

export const LECTURERS: Lecturer[] = [
	{ id: 'L1', name: 'Nguyễn Văn A' },
	{ id: 'L2', name: 'Trần Thị B' },
	{ id: 'L3', name: 'Lê Văn C' },
	{ id: 'L4', name: 'Phạm Minh D' },
	{ id: 'L5', name: 'Hoàng Anh E' },
];

export const INITIAL_COURSES: Course[] = [
	{
		id: 'C1',
		name: 'Lập trình React cơ bản',
		lecturerId: 'L1',
		studentCount: 25,
		description: 'Khóa học dành cho người mới bắt đầu',
		status: CourseStatus.OPEN,
	},
	{
		id: 'C2',
		name: 'Node.js Nâng cao',
		lecturerId: 'L2',
		studentCount: 0,
		description: 'Tìm hiểu sâu về Event Loop',
		status: CourseStatus.PAUSED,
	},
	{
		id: 'C3',
		name: 'TypeScript Masterclass',
		lecturerId: 'L3',
		studentCount: 15,
		description: 'Làm chủ Static Typing',
		status: CourseStatus.OPEN,
	},
	{
		id: 'C4',
		name: 'UI/UX Design with AntD',
		lecturerId: 'L1',
		studentCount: 10,
		description: 'Thiết kế giao diện chuyên nghiệp',
		status: CourseStatus.CLOSED,
	},
	{
		id: 'C5',
		name: 'Cấu trúc dữ liệu và Giải thuật',
		lecturerId: 'L4',
		studentCount: 40,
		description: 'Nền tảng CNTT vững chắc',
		status: CourseStatus.OPEN,
	},
];
