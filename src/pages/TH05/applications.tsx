import { Table, Button } from 'antd';
import { useState } from 'react';
import { applications } from './data';
import { Application } from './types';

export default function Applications() {
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

	const rowSelection = {
		selectedRowKeys,
		onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
	};

	const columns = [
		{ title: 'Tên', dataIndex: 'fullName' },
		{ title: 'Email', dataIndex: 'email' },
		{ title: 'SĐT', dataIndex: 'phone' },
		{ title: 'Trạng thái', dataIndex: 'status' },
	];

	return (
		<>
			<Button onClick={() => console.log(selectedRowKeys)}>Duyệt</Button>
			<Button danger onClick={() => console.log(selectedRowKeys)}>
				Từ chối
			</Button>

			<Table<Application> rowKey='id' rowSelection={rowSelection} columns={columns} dataSource={applications} />
		</>
	);
}
