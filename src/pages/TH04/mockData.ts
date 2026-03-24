import { GraduationBook, Decision, FieldConfig, Diploma } from './data';

export const books: GraduationBook[] = [
	{ id: 'b1', year: 2025, currentNo: 10 },
	{ id: 'b2', year: 2026, currentNo: 5 },
];

export const decisions: Decision[] = [
	{
		id: 'd1',
		decisionNo: '123/QĐ-PTIT',
		date: '2026-01-15',
		summary: 'Tốt nghiệp đợt 1',
		bookId: 'b2',
	},
];

export const fieldConfigs: FieldConfig[] = [
	{ id: 'f1', fieldName: 'Dân tộc', dataType: 'String' },
	{ id: 'f2', fieldName: 'Điểm TB', dataType: 'Number' },
	{ id: 'f3', fieldName: 'Ngày nhập học', dataType: 'Date' },
];

export const diplomas: Diploma[] = [
	{
		id: 'v1',
		soVaoSo: 1,
		soHieu: 'B2026-001',
		maSV: 'B21DCCN001',
		hoTen: 'Nguyễn Văn A',
		decisionId: 'd1',
		f1: 'Kinh',
		f2: 3.5,
	},
];
