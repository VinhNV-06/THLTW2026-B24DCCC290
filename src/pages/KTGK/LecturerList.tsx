import React from 'react';
import { Table, Card, Tag } from 'antd';
import { LECTURERS } from './data';
import { Lecturer } from './types';

const LecturerList: React.FC = () => {
	const columns = [
		{ title: 'Mã GV', dataIndex: 'id', key: 'id', width: 120 },
		{ title: 'Họ và Tên', dataIndex: 'name', key: 'name' },
		{
			title: 'Chuyên môn',
			key: 'major',
			render: () => <Tag color='blue'>Công nghệ thông tin</Tag>,
		},
	];

	return (
		<Card title='Danh sách giảng viên'>
			<Table dataSource={LECTURERS} columns={columns} rowKey='id' pagination={false} />
		</Card>
	);
};

export default LecturerList;
