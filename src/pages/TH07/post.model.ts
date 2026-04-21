import { useState, useCallback } from 'react';
import { Post, PostSearchParams } from './post.type';
import { postService } from './post.service';

export default function usePostModel() {
	const [posts, setPosts] = useState<Post[]>(postService.getPosts());

	const fetchPosts = useCallback((params?: PostSearchParams) => {
		const data = postService.getPosts(params);
		setPosts(data);
	}, []);

	return { posts, fetchPosts };
}
