import { Task } from './types';
import { initialTasks } from './fakeData';

const STORAGE_KEY = 'tasks';

export const getTasks = (): Task[] => {
	const data = localStorage.getItem(STORAGE_KEY);
	if (!data) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
		return initialTasks;
	}
	return JSON.parse(data);
};

export const saveTasks = (tasks: Task[]): void => {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};
