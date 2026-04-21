import React, { useState, useEffect } from 'react';
import { Row, Col, Select, Pagination } from 'antd';
import { postService } from './post.service';
import { tagService } from './tag.service';
import PostCard from './PostCard';
import SearchBar from './SearchBar';

const Home: React.FC = () => {
	const [keyword, setKeyword] = useState('');
	const [tag, setTag] = useState<string | undefined>();
	const posts = postService.getPosts({ keyword, tag, status: 'published' });

	return (
		<div>
			<Row gutter={[16, 16]} align='middle' style={{ marginBottom: 24 }}>
				<Col span={12}>
					<SearchBar onSearch={setKeyword} />
				</Col>
				<Col span={6}>
					<Select
						placeholder='Lọc theo tag'
						style={{ width: '100%' }}
						allowClear
						onChange={setTag}
						options={tagService.getTags().map((t) => ({ label: t.name, value: t.id }))}
					/>
				</Col>
			</Row>
			<Row gutter={[16, 16]}>
				{posts.map((p) => (
					<Col span={8} key={p.id}>
						<PostCard post={p} />
					</Col>
				))}
			</Row>
			<Pagination style={{ marginTop: 24, textAlign: 'center' }} total={posts.length} pageSize={9} />
		</div>
	);
};

export default Home;
