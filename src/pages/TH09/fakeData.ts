import { Task } from './types';

export const initialTasks: Task[] = [
	{
		id: '1',
		name: 'Thiết kế Database',
		description: 'Thiết kế schema cho dự án LMS',
		deadline: '2026-05-10',
		priority: 'HIGH',
		status: 'DONE',
		tags: ['Backend', 'SQL'],
	},
	{
		id: '2',
		name: 'Học React Query',
		description: 'Tìm hiểu cách cache dữ liệu',
		deadline: '2026-05-01', // Đã quá hạn
		priority: 'MEDIUM',
		status: 'IN_PROGRESS',
		tags: ['Frontend'],
	},
	{
		id: '3',
		name: 'Viết Unit Test',
		description: 'Test các hàm logic trong storage.ts',
		deadline: '2026-05-15',
		priority: 'LOW',
		status: 'TODO',
		tags: ['Testing'],
	},
	{
		id: '4',
		name: 'Fix bug UI Kanban',
		description: 'Sửa lỗi z-index khi drag card',
		deadline: '2026-05-06',
		priority: 'HIGH',
		status: 'TODO',
		tags: ['UI/UX'],
	},
	{
		id: '5',
		name: 'Review Code',
		description: 'Review pull request của team member',
		deadline: '2026-05-07',
		priority: 'MEDIUM',
		status: 'IN_PROGRESS',
		tags: ['Management'],
	},
];
