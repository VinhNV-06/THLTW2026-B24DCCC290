export interface FieldConfig {
	id: string;
	fieldName: string;
	dataType: 'String' | 'Number' | 'Date';
}

export interface GraduationBook {
	id: string;
	year: number;
	currentNo: number;
}

export interface Decision {
	id: string;
	decisionNo: string;
	date: string;
	summary: string;
	bookId: string;
}

export interface Diploma {
	id: string;
	soVaoSo: number;
	soHieu: string;
	maSV: string;
	hoTen: string;
	decisionId: string;
	[fieldId: string]: string | number;
}
