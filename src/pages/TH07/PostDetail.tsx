import React from 'react';
import { useParams, history } from 'umi';
import { Button, Typography, Tag, Divider } from 'antd';
import { postService } from './post.service';

const PostDetail: React.FC = () => {
	const { slug } = useParams<{ slug: string }>();
	const post = postService.getPostBySlug(slug || '');

	if (!post) return <div>Bài viết không tồn tại</div>;

	return (
		<div>
			<Button onClick={() => history.goBack()}>Quay lại</Button>
			<Typography.Title>{post.title}</Typography.Title>
			<div style={{ marginBottom: 16 }}>
				<span>
					Tác giả: <b>{post.author}</b>
				</span>{' '}
				| <span>Lượt xem: {post.viewCount}</span>
			</div>
			<div>
				{post.tags.map((t) => (
					<Tag color='green' key={t}>
						{t}
					</Tag>
				))}
			</div>
			<Divider />
			<div className='markdown-content' style={{ fontSize: '1.1rem' }}>
				{post.content}
			</div>
		</div>
	);
};

export default PostDetail;
