import React from 'react';
import { Tag } from 'antd';
import { Tag as TagType } from './tag.type';

const { CheckableTag } = Tag;

interface Props {
	tags: TagType[];
	selectedTag?: string;
	onChange: (tagId: string | undefined) => void;
}

const TagFilter: React.FC<Props> = ({ tags, selectedTag, onChange }) => (
	<div style={{ marginBottom: 16 }}>
		<span style={{ marginRight: 8, fontWeight: 'bold' }}>Bộ lọc:</span>
		<CheckableTag checked={!selectedTag} onChange={() => onChange(undefined)} style={{ border: '1px solid #d9d9d9' }}>
			Tất cả
		</CheckableTag>
		{tags.map((t) => (
			<CheckableTag
				key={t.id}
				checked={selectedTag === t.id}
				onChange={(checked) => onChange(checked ? t.id : undefined)}
				style={{ border: '1px solid #d9d9d9', marginLeft: 8 }}
			>
				{t.name}
			</CheckableTag>
		))}
	</div>
);

export default TagFilter;
