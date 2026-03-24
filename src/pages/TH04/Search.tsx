import React, { useState } from 'react';
import { ProForm, ProFormText, ProTable } from '@ant-design/pro-components';
import { Card, message } from 'antd';
import { diplomas, decisions } from './mockData';

interface Result {
	id: string;
	soHieu: string;
	hoTen: string;
	decisionNo: string;
}

export default () => {
	const [data, setData] = useState<Result[]>([]);
	const [viewCount, setViewCount] = useState(0);

	const onSearch = async (values: Record<string, string>) => {
		const count = Object.values(values).filter((v) => v).length;

		if (count < 2) {
			message.warning('Nhập ít nhất 2 trường');
			return;
		}

		const result = diplomas.filter(
			(d) => (!values.soHieu || d.soHieu.includes(values.soHieu)) && (!values.hoTen || d.hoTen.includes(values.hoTen)),
		);

		const mapped: Result[] = result.map((d) => ({
			id: d.id,
			soHieu: d.soHieu,
			hoTen: d.hoTen,
			decisionNo: decisions.find((x) => x.id === d.decisionId)?.decisionNo || '',
		}));

		setData(mapped);
		setViewCount((v) => v + 1);
	};

	return (
		<Card title='Tra cứu'>
			<ProForm onFinish={onSearch}>
				<ProFormText name='soHieu' label='Số hiệu' />
				<ProFormText name='hoTen' label='Họ tên' />
			</ProForm>

			{data.length > 0 && (
				<ProTable
					rowKey='id'
					search={false}
					dataSource={data}
					columns={[
						{ title: 'Họ tên', dataIndex: 'hoTen' },
						{ title: 'Số hiệu', dataIndex: 'soHieu' },
						{ title: 'Quyết định', dataIndex: 'decisionNo' },
					]}
				/>
			)}
		</Card>
	);
};
