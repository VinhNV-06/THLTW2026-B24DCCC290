export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface Subject {
	id: string;
	code: string;
	name: string;
	credits: number;
}

export interface Question {
	id: string;
	code: string;
	subjectId: string;
	knowledgeBlockId: string;
	content: string;
	difficulty: Difficulty;
}

export interface ExamRequirement {
	knowledgeBlockId: string;
	difficulty: Difficulty;
	quantity: number;
}

export interface ExamStructure {
	id: string;
	name: string;
	subjectId: string;
	requirements: ExamRequirement[];
}
