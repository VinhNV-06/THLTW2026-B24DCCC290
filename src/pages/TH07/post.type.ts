export interface Post {
	id: string;
	title: string;
	slug: string;
	content: string;
	thumbnail: string;
	summary: string;
	author: string;
	createdAt: string;
	tags: string[];
	status: 'draft' | 'published';
	viewCount: number;
}

export interface PostSearchParams {
	keyword?: string;
	tag?: string;
	status?: 'draft' | 'published';
}
