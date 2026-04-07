import React, { useState } from 'react';
import {
	Layout,
	Table,
	Button,
	Modal,
	Form,
	Input,
	InputNumber,
	Select,
	Space,
	Popconfirm,
	message,
	Row,
	Col,
	Statistic,
	Card,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Destination } from './types';
import { FAKE_DESTINATIONS } from './fakeData';

const AdminPage: React.FC = () => {
	const [data, setData] = useState<Destination[]>(FAKE_DESTINATIONS);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingItem, setEditingItem] = useState<Destination | null>(null);
	const [form] = Form.useForm();

	const handleOpenModal = (record?: Destination) => {
		if (record) {
			setEditingItem(record);
			form.setFieldsValue(record);
		} else {
			setEditingItem(null);
			form.resetFields();
		}
		setIsModalOpen(true);
	};

	const handleSave = (values: any) => {
		if (editingItem) {
			setData(data.map((item) => (item.id === editingItem.id ? { ...item, ...values } : item)));
			message.success('Updated successfully');
		} else {
			const newItem = { ...values, id: Date.now().toString() };
			setData([...data, newItem]);
			message.success('Created successfully');
		}
		setIsModalOpen(false);
	};

	const handleDelete = (id: string) => {
		setData(data.filter((item) => item.id !== id));
		message.warning('Destination deleted');
	};

	const columns = [
		{ title: 'Name', dataIndex: 'name', key: 'name' },
		{ title: 'Location', dataIndex: 'location', key: 'location' },
		{ title: 'Price', dataIndex: 'price', render: (val: number) => `$${val}` },
		{ title: 'Type', dataIndex: 'type', render: (val: string) => val.toUpperCase() },
		{
			title: 'Action',
			key: 'action',
			render: (_: any, record: Destination) => (
				<Space>
					<Button icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
					<Popconfirm title='Sure to delete?' onConfirm={() => handleDelete(record.id)}>
						<Button danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<Layout style={{ padding: '24px' }}>
			<Row gutter={16} style={{ marginBottom: 24 }}>
				<Col span={8}>
					<Card>
						<Statistic title='Total Destinations' value={data.length} />
					</Card>
				</Col>
				<Col span={8}>
					<Card>
						<Statistic title='Active Itineraries' value={12} prefix={<ShoppingCartOutlined />} />
					</Card>
				</Col>
				<Col span={8}>
					<Card>
						<Statistic title='Avg. Cost' value={350} prefix='$' />
					</Card>
				</Col>
			</Row>

			<div style={{ marginBottom: 16, textAlign: 'right' }}>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
					Add New Destination
				</Button>
			</div>

			<Table dataSource={data} columns={columns} rowKey='id' pagination={{ pageSize: 5 }} />

			<Modal
				title={editingItem ? 'Edit Destination' : 'Add Destination'}
				open={isModalOpen}
				onCancel={() => setIsModalOpen(false)}
				onOk={() => form.submit()}
			>
				<Form form={form} layout='vertical' onFinish={handleSave}>
					<Form.Item name='name' label='Name' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='location' label='Location' rules={[{ required: true }]}>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='type' label='Type' rules={[{ required: true }]}>
								<Select>
									<Select.Option value='beach'>Beach</Select.Option>
									<Select.Option value='mountain'>Mountain</Select.Option>
									<Select.Option value='city'>City</Select.Option>
								</Select>
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={16}>
						<Col span={8}>
							<Form.Item name='foodCost' label='Food Cost'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='hotelCost' label='Hotel Cost'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='transportCost' label='Trans Cost'>
								<InputNumber style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item name='image' label='Image URL'>
						<Input />
					</Form.Item>
				</Form>
			</Modal>
		</Layout>
	);
};

export default AdminPage;
