import React, { useState } from 'react';
import { ProTable, ModalForm, ProFormText, ProFormSelect } from '@ant-design/pro-components';
import { fieldConfigs as initialConfigs } from './mockData';
import type { FieldConfig } from './data';

export default () => {
	const [configs, setConfigs] = useState<FieldConfig[]>(initialConfigs);

	return (
		<ProTable<FieldConfig>
			rowKey='id'
			dataSource={configs}
			search={false}
			headerTitle='Field Config'
			toolBarRender={() => [
				<ModalForm<FieldConfig>
					key='add'
					trigger={<a>+ Thêm</a>}
					onFinish={async (values) => {
						setConfigs([...configs, { ...values, id: Date.now().toString() }]);
						return true;
					}}
				>
					<ProFormText name='fieldName' label='Tên' />
					<ProFormSelect
						name='dataType'
						label='Kiểu'
						options={[
							{ label: 'String', value: 'String' },
							{ label: 'Number', value: 'Number' },
							{ label: 'Date', value: 'Date' },
						]}
					/>
				</ModalForm>,
			]}
			columns={[
				{ title: 'Tên', dataIndex: 'fieldName' },
				{ title: 'Kiểu', dataIndex: 'dataType' },
			]}
		/>
	);
};
