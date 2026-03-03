import React, { useState } from 'react';
import { Input, Button, Tag, Space, Card, message } from 'antd';
import { PlusOutlined, BookOutlined } from '@ant-design/icons';
import { Subject } from './types';

interface Props {
	subjects: Subject[];
	onUpdate: (subjects: Subject[]) => void;
	onRemoveSubject?: (id: string) => void; 
}

const SubjectManager: React.FC<Props> = ({ subjects, onUpdate, onRemoveSubject }) => {
	const [inputValue, setInputValue] = useState('');

	const handleAdd = () => {
		if (!inputValue.trim()) return;
		if (subjects.find((s) => s.name === inputValue.trim())) {
			message.warning('Môn học này đã tồn tại!');
			return;
		}
		const newSubject: Subject = {
			id: Date.now().toString(),
			name: inputValue.trim(),
		};
		onUpdate([...subjects, newSubject]);
		setInputValue('');
	};

	const handleRemove = (id: string) => {
		onUpdate(subjects.filter((s) => s.id !== id));
		if (onRemoveSubject) {
			onRemoveSubject(id);
		}
	};

	return (
		<Card
			title={
				<span>
					<BookOutlined /> Danh mục môn học
				</span>
			}
		>
			<Space style={{ width: '100%', marginBottom: '16px' }}>
				<Input
					placeholder='Toán, Văn, Anh...'
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					onPressEnter={handleAdd}
				/>
				<Button type='primary' onClick={handleAdd} icon={<PlusOutlined />}>
					Thêm
				</Button>
			</Space>
			<div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
				{subjects.map((sub) => (
					<Tag key={sub.id} closable onClose={() => handleRemove(sub.id)} color='blue'>
						{sub.name}
					</Tag>
				))}
			</div>
		</Card>
	);
};

export default SubjectManager;
