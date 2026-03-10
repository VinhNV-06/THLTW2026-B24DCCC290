export const SUBJECT_MAP = {
	'1': { text: 'Lập trình Java', code: 'JV01' },
	'2': { text: 'Cấu trúc dữ liệu', code: 'DSA02' },
	'3': { text: 'Cơ sở dữ liệu', code: 'DB03' },
};

export const DIFFICULTY_ENUM = {
	Dễ: { text: 'Dễ', status: 'Success' },
	'Trung bình': { text: 'Trung bình', status: 'Default' },
	Khó: { text: 'Khó', status: 'Warning' },
	'Rất khó': { text: 'Rất khó', status: 'Error' },
};

// Ngân hàng câu hỏi giả lập
export const MOCK_QUESTIONS = [
	{ id: '1', code: 'CH01', subjectId: '1', knowledgeBlockId: 'Tổng quan', content: 'OOP là gì?', difficulty: 'Dễ' },
	{
		id: '2',
		code: 'CH02',
		subjectId: '1',
		knowledgeBlockId: 'Tổng quan',
		content: 'Tính kế thừa?',
		difficulty: 'Trung bình',
	},
];
