import { Table, Button } from 'antd';
import { Club } from './types';
import { clubs } from './data';

export default function Clubs() {
	const columns = [
		{ title: 'Tên', dataIndex: 'name' },
		{ title: 'Chủ nhiệm', dataIndex: 'president' },
		{ title: 'Ngày', dataIndex: 'createdAt' },
		{
			title: 'Hoạt động',
			dataIndex: 'isActive',
			render: (v: boolean) => (v ? 'Có' : 'Không'),
		},
	];

	return (
		<>
			<Button type='primary'>Thêm CLB</Button>
			<Table rowKey='id' columns={columns} dataSource={clubs} />
		</>
	);
}
