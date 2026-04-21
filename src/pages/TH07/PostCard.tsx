import React from 'react';
import { Card, Tag } from 'antd';
import { Post } from './post.type';
import { history } from 'umi';

const PostCard: React.FC<{ post: Post }> = ({ post }) => (
	<Card
		hoverable
		cover={<img alt={post.title} src={post.thumbnail} style={{ height: 180, objectFit: 'cover' }} />}
		onClick={() => history.push(`/post/${post.slug}`)}
	>
		<Card.Meta title={post.title} description={post.summary} />
		<div style={{ marginTop: 12 }}>
			{post.tags.map((t) => (
				<Tag key={t} color='blue'>
					{t}
				</Tag>
			))}
		</div>
	</Card>
);

export default PostCard;
