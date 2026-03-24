import React, { useState } from 'react';
import { ProTable, ModalForm, ProFormText, ProFormDigit, ProFormDatePicker } from '@ant-design/pro-components';
import { diplomas as initialDiplomas, fieldConfigs, books } from './mockData';
import type { Diploma } from './data';

export default () => {
	const [diplomas, setDiplomas] = useState<Diploma[]>(initialDiplomas);
	const [currentNo, setCurrentNo] = useState<number>(books[1].currentNo);

	return (
		<ProTable<Diploma>
			rowKey='id'
			dataSource={diplomas}
			search={false}
			headerTitle='Văn bằng'
			toolBarRender={() => [
				<ModalForm<Record<string, string | number>>
					key='add'
					trigger={<a>+ Thêm</a>}
					onFinish={async (values) => {
						const newDiploma: Diploma = {
							id: Date.now().toString(),
							soVaoSo: currentNo,
							soHieu: String(values.soHieu),
							maSV: String(values.maSV),
							hoTen: String(values.hoTen),
							decisionId: 'd1',
						};

						fieldConfigs.forEach((f) => {
							newDiploma[f.id] = values[f.id];
						});

						setDiplomas([...diplomas, newDiploma]);
						setCurrentNo(currentNo + 1);

						return true;
					}}
				>
					<ProFormDigit name='soVaoSo' initialValue={currentNo} disabled />
					<ProFormText name='soHieu' label='Số hiệu' />
					<ProFormText name='maSV' label='MSV' />
					<ProFormText name='hoTen' label='Họ tên' />

					{fieldConfigs.map((f) =>
						f.dataType === 'Date' ? (
							<ProFormDatePicker key={f.id} name={f.id} label={f.fieldName} />
						) : f.dataType === 'Number' ? (
							<ProFormDigit key={f.id} name={f.id} label={f.fieldName} />
						) : (
							<ProFormText key={f.id} name={f.id} label={f.fieldName} />
						),
					)}
				</ModalForm>,
			]}
			columns={[
				{ title: 'Số hiệu', dataIndex: 'soHieu' },
				{ title: 'Họ tên', dataIndex: 'hoTen' },
				{ title: 'Dân tộc', render: (_, r) => r['f1'] },
			]}
		/>
	);
};
