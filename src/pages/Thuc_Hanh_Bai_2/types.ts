export interface Subject {
	id: string;
	name: string;
}

export interface StudySession {
	id: string;
	subjectId: string;
	date: string;
	duration: number; 
	content: string; 
	notes: string; 
}

export interface MonthlyGoal {
	month: string; 
	subjectId: string;
	targetMinutes: number;
}
