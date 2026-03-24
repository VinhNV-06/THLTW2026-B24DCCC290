import React, { useState } from 'react';
import { ProTable, ModalForm, ProFormText, ProFormDatePicker, ProFormSelect } from '@ant-design/pro-components';
import { decisions as initialDecisions, books } from './mockData';
import type { Decision } from './data';

export default () => {
	const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);

	const bookOptions = books.map((b) => ({
		label: `Sổ ${b.year}`,
		value: b.id,
	}));

	return (
		<ProTable<Decision>
			rowKey='id'
			dataSource={decisions}
			search={false}
			headerTitle='Quyết định'
			toolBarRender={() => [
				<ModalForm<Decision>
					key='add'
					title='Thêm'
					trigger={<a>+ Thêm</a>}
					onFinish={async (values) => {
						setDecisions([...decisions, { ...values, id: Date.now().toString() }]);
						return true;
					}}
				>
					<ProFormText name='decisionNo' label='Số QĐ' />
					<ProFormDatePicker name='date' label='Ngày' />
					<ProFormText name='summary' label='Trích yếu' />
					<ProFormSelect name='bookId' label='Sổ' options={bookOptions} />
				</ModalForm>,
			]}
			columns={[
				{ title: 'Số QĐ', dataIndex: 'decisionNo' },
				{ title: 'Ngày', dataIndex: 'date' },
				{ title: 'Trích yếu', dataIndex: 'summary' },
			]}
		/>
	);
};
