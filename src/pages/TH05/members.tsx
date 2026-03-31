import { Table } from 'antd';
import { members } from './data';

export default function Members() {
	const columns = [
		{ title: 'Tên', dataIndex: 'fullName' },
		{ title: 'Email', dataIndex: 'email' },
		{ title: 'SĐT', dataIndex: 'phone' },
		{ title: 'CLB', dataIndex: 'clubId' },
	];

	return <Table rowKey='id' columns={columns} dataSource={members} />;
}
