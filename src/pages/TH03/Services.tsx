import React, { useState } from 'react';
import {
	ProTable,
	ModalForm,
	ProFormText,
	ProFormDigit,
	ProFormTextArea,
	ProColumns,
} from '@ant-design/pro-components';
import { Button, message, Popconfirm, Space } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { ServiceItem } from './types';
import { initialServices } from './mockData';

const Services: React.FC = () => {
	const [dataSource, setDataSource] = useState<ServiceItem[]>(initialServices);

	const columns: ProColumns<ServiceItem>[] = [
		{
			title: 'Tên dịch vụ',
			dataIndex: 'name',
			copyable: true,
			formItemProps: {
				rules: [{ required: true, message: 'Vui lòng nhập tên dịch vụ' }],
			},
		},
		{
			title: 'Giá tiền (VNĐ)',
			dataIndex: 'price',
			valueType: 'money',
			locale: 'vi-VN',
		},
		{
			title: 'Thời lượng',
			dataIndex: 'duration',
			render: (val) => `${val} phút`,
		},
		{
			title: 'Mô tả',
			dataIndex: 'description',
			ellipsis: true, 
			search: false,
		},
		{
			title: 'Thao tác',
			valueType: 'option',
			key: 'option',
			render: (text, record) => [
				<ModalForm<ServiceItem>
					key='edit'
					title='Chỉnh sửa dịch vụ'
					trigger={
						<a>
							<EditOutlined /> Sửa
						</a>
					}
					initialValues={record}
					onFinish={async (values) => {
						setDataSource(dataSource.map((item) => (item.id === record.id ? { ...values, id: record.id } : item)));
						message.success('Cập nhật thành công');
						return true;
					}}
				>
					<ProFormText name='name' label='Tên dịch vụ' />
					<ProFormDigit name='price' label='Giá (VNĐ)' />
					<ProFormDigit name='duration' label='Thời lượng (Phút)' />
					<ProFormTextArea name='description' label='Mô tả' />
				</ModalForm>,
				<Popconfirm
					key='delete'
					title='Bạn có chắc chắn muốn xóa dịch vụ này?'
					onConfirm={() => {
						setDataSource(dataSource.filter((item) => item.id !== record.id));
						message.success('Đã xóa dịch vụ');
					}}
				>
					<a style={{ color: 'red' }}>
						<DeleteOutlined /> Xóa
					</a>
				</Popconfirm>,
			],
		},
	];

	return (
		<ProTable<ServiceItem>
			headerTitle='Danh mục Dịch vụ'
			rowKey='id'
			search={{ labelWidth: 'auto' }}
			dataSource={dataSource}
			columns={columns}
			toolBarRender={() => [
				<ModalForm<ServiceItem>
					key='add'
					title='Thêm dịch vụ mới'
					trigger={
						<Button type='primary'>
							<PlusOutlined /> Thêm dịch vụ
						</Button>
					}
					onFinish={async (values) => {
						const newService = { ...values, id: Date.now() };
						setDataSource([...dataSource, newService]);
						message.success('Thêm dịch vụ thành công');
						return true;
					}}
				>
					<ProFormText name='name' label='Tên dịch vụ' placeholder='VD: Cắt tóc nam' />
					<ProFormDigit name='price' label='Giá (VNĐ)' min={0} fieldProps={{ step: 1000 }} />
					<ProFormDigit name='duration' label='Thời lượng (Phút)' min={1} />
					<ProFormTextArea name='description' label='Mô tả chi tiết' />
				</ModalForm>,
			]}
		/>
	);
};

export default Services;
