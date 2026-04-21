import { Tag } from './tag.type';

let tags: Tag[] = [
	{ id: '1', name: 'React', slug: 'react', postCount: 10 },
	{ id: '2', name: 'TypeScript', slug: 'typescript', postCount: 5 },
	{ id: '3', name: 'UmiJS', slug: 'umijs', postCount: 3 },
	{ id: '4', name: 'Ant Design', slug: 'antd', postCount: 8 },
	{ id: '5', name: 'Frontend', slug: 'frontend', postCount: 12 },
];

export const tagService = {
	getTags: (): Tag[] => [...tags],
	addTag: (tag: Omit<Tag, 'id' | 'postCount'>): Tag => {
		const newTag = { ...tag, id: Date.now().toString(), postCount: 0 };
		tags.push(newTag);
		return newTag;
	},
	deleteTag: (id: string) => {
		tags = tags.filter((t) => t.id !== id);
	},
};
