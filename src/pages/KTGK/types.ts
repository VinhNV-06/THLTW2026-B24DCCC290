export enum CourseStatus {
	OPEN = 'OPEN',
	CLOSED = 'CLOSED',
	PAUSED = 'PAUSED',
}

export interface Lecturer {
	id: string;
	name: string;
}

export interface Course {
	id: string;
	name: string;
	lecturerId: string;
	studentCount: number;
	description: string;
	status: CourseStatus;
}

export interface CourseFormData extends Omit<Course, 'id'> {
	id?: string;
}
