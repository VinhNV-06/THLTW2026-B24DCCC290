export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface Task {
	id: string;
	name: string;
	description: string;
	deadline: string; // ISO String
	priority: Priority;
	status: TaskStatus;
	tags: string[];
}

export interface DashboardStats {
	total: number;
	completed: number;
	overdue: number;
}
