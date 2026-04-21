import { Post, PostSearchParams } from './post.type';

let posts: Post[] = [
	{
		id: '1',
		title: 'Lộ trình học React 2026',
		slug: 'lo-trinh-react-2026',
		content: '# React 2026\nNội dung chi tiết về React...',
		thumbnail: 'https://picsum.photos/400/200?random=1',
		summary: 'Hướng dẫn học React từ cơ bản đến nâng cao.',
		author: 'Nguyễn Viết Vinh',
		createdAt: '2026-04-20',
		tags: ['1', '5'],
		status: 'published',
		viewCount: 120,
	},
	{
		id: '2',
		title: 'Làm chủ TypeScript',
		slug: 'mastering-typescript',
		content: '# TypeScript\nDiệt sạch any trong code của bạn!',
		thumbnail: 'https://picsum.photos/400/200?random=2',
		summary: 'Cách viết code TS chuẩn Senior.',
		author: 'VinhNV',
		createdAt: '2026-04-21',
		tags: ['2'],
		status: 'published',
		viewCount: 85,
	},
	{
		id: '3',
		title: 'UmiJS Framework',
		slug: 'umijs-intro',
		content: 'Content...',
		thumbnail: 'https://picsum.photos/400/200?random=3',
		summary: 'Tại sao dùng Umi?',
		author: 'Vinh',
		createdAt: '2026-04-19',
		tags: ['3'],
		status: 'published',
		viewCount: 50,
	},
	{
		id: '4',
		title: 'Ant Design Tips',
		slug: 'antd-tips',
		content: 'Content...',
		thumbnail: 'https://picsum.photos/400/200?random=4',
		summary: 'Tối ưu UI với Antd.',
		author: 'Vinh',
		createdAt: '2026-04-18',
		tags: ['4'],
		status: 'draft',
		viewCount: 10,
	},
	{
		id: '5',
		title: 'Fullstack Web',
		slug: 'fullstack-web',
		content: 'Content...',
		thumbnail: 'https://picsum.photos/400/200?random=5',
		summary: 'Từ FE đến BE.',
		author: 'Vinh',
		createdAt: '2026-04-17',
		tags: ['1', '2', '5'],
		status: 'published',
		viewCount: 200,
	},
];

export const postService = {
	getPosts: (params?: PostSearchParams): Post[] => {
		let filtered = [...posts];
		if (params?.keyword) {
			filtered = filtered.filter((p) => p.title.toLowerCase().includes(params.keyword!.toLowerCase()));
		}
		if (params?.tag) {
			filtered = filtered.filter((p) => p.tags.includes(params.tag!));
		}
		if (params?.status) {
			filtered = filtered.filter((p) => p.status === params.status);
		}
		return filtered;
	},
	getPostBySlug: (slug: string): Post | undefined => {
		const post = posts.find((p) => p.slug === slug);
		if (post) post.viewCount += 1;
		return post;
	},
	savePost: (post: Post) => {
		const index = posts.findIndex((p) => p.id === post.id);
		if (index > -1) posts[index] = post;
		else posts.push({ ...post, id: Date.now().toString() });
	},
	deletePost: (id: string) => {
		posts = posts.filter((p) => p.id !== id);
	},
};
