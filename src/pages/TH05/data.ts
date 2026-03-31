import { Club, Application, Member, History } from './types';

export const clubs: Club[] = [
	{ id: '1', name: 'IT', image: '', createdAt: '2020', description: '', president: 'A', isActive: true },
	{ id: '2', name: 'Music', image: '', createdAt: '2021', description: '', president: 'B', isActive: true },
	{ id: '3', name: 'Dance', image: '', createdAt: '2019', description: '', president: 'C', isActive: false },
	{ id: '4', name: 'Art', image: '', createdAt: '2022', description: '', president: 'D', isActive: true },
	{ id: '5', name: 'Sport', image: '', createdAt: '2023', description: '', president: 'E', isActive: true },
];

export const applications: Application[] = [
	{
		id: '1',
		fullName: 'A',
		email: 'a@gmail.com',
		phone: '1',
		gender: 'MALE',
		address: 'HN',
		skill: 'Code',
		clubId: '1',
		reason: 'Thích',
		status: 'PENDING',
	},
	{
		id: '2',
		fullName: 'B',
		email: 'b@gmail.com',
		phone: '2',
		gender: 'FEMALE',
		address: 'HN',
		skill: 'Sing',
		clubId: '2',
		reason: 'Đam mê',
		status: 'APPROVED',
	},
	{
		id: '3',
		fullName: 'C',
		email: 'c@gmail.com',
		phone: '3',
		gender: 'MALE',
		address: 'HN',
		skill: 'Dance',
		clubId: '3',
		reason: 'Thích',
		status: 'REJECTED',
		note: 'Không phù hợp',
	},
	{
		id: '4',
		fullName: 'D',
		email: 'd@gmail.com',
		phone: '4',
		gender: 'FEMALE',
		address: 'HN',
		skill: 'Art',
		clubId: '4',
		reason: 'Đam mê',
		status: 'PENDING',
	},
	{
		id: '5',
		fullName: 'E',
		email: 'e@gmail.com',
		phone: '5',
		gender: 'MALE',
		address: 'HN',
		skill: 'Sport',
		clubId: '5',
		reason: 'Thích',
		status: 'APPROVED',
	},
];

export const members: Member[] = [
	{ id: '1', fullName: 'B', email: 'b@gmail.com', phone: '2', clubId: '2' },
	{ id: '2', fullName: 'E', email: 'e@gmail.com', phone: '5', clubId: '5' },
	{ id: '3', fullName: 'F', email: 'f@gmail.com', phone: '6', clubId: '1' },
	{ id: '4', fullName: 'G', email: 'g@gmail.com', phone: '7', clubId: '1' },
	{ id: '5', fullName: 'H', email: 'h@gmail.com', phone: '8', clubId: '3' },
];

export const histories: History[] = [
	{ id: '1', applicationId: '3', action: 'REJECTED', time: '10:00', note: 'Không phù hợp' },
	{ id: '2', applicationId: '2', action: 'APPROVED', time: '11:00', note: '' },
	{ id: '3', applicationId: '5', action: 'APPROVED', time: '12:00', note: '' },
	{ id: '4', applicationId: '1', action: 'REJECTED', time: '13:00', note: 'Thiếu kỹ năng' },
	{ id: '5', applicationId: '4', action: 'APPROVED', time: '14:00', note: '' },
];
