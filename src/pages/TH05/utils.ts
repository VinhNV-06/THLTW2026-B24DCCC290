import { Application } from './types';

export const countStatus = (data: Application[]) => ({
	pending: data.filter((i) => i.status === 'PENDING').length,
	approved: data.filter((i) => i.status === 'APPROVED').length,
	rejected: data.filter((i) => i.status === 'REJECTED').length,
});
