export interface Club {
	id: string;
	name: string;
	image: string;
	createdAt: string;
	description: string;
	president: string;
	isActive: boolean;
}

export type Status = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Application {
	id: string;
	fullName: string;
	email: string;
	phone: string;
	gender: 'MALE' | 'FEMALE';
	address: string;
	skill: string;
	clubId: string;
	reason: string;
	status: Status;
	note?: string;
}

export interface Member {
	id: string;
	fullName: string;
	email: string;
	phone: string;
	clubId: string;
}

export interface History {
	id: string;
	applicationId: string;
	action: 'APPROVED' | 'REJECTED';
	time: string;
	note: string;
}
