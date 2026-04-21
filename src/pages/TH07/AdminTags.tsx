import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Popconfirm, Modal, Form, Input, message } from 'antd';
import { tagService } from './tag.service';
import { Tag } from './tag.type';

const AdminTags: React.FC = () => {
	const [data, setData] = useState<Tag[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingTag, setEditingTag] = useState<Tag | null>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		setData(tagService.getTags());
	}, []);
	const showAddModal = () => {
		setEditingTag(null);
		form.resetFields();
		setIsModalOpen(true);
	};

	const showEditModal = (record: Tag) => {
		setEditingTag(record);
		form.setFieldsValue(record); // Đổ dữ liệu cũ vào form
		setIsModalOpen(true);
	};
	const handleSave = (values: { name: string; slug: string }) => {
		if (editingTag) {
			const allTags = tagService.getTags();
			const index = allTags.findIndex((t) => t.id === editingTag.id);
			if (index > -1) {
				allTags[index] = { ...editingTag, ...values };
			}
			message.success('Cập nhật thẻ thành công!');
		} else {
			tagService.addTag(values);
			message.success('Thêm thẻ mới thành công!');
		}

		setData([...tagService.getTags()]);
		setIsModalOpen(false);
		form.resetFields();
	};

	const columns = [
		{
			title: 'Tên Thẻ',
			dataIndex: 'name',
			key: 'name',
			render: (text: string) => <b>{text}</b>,
		},
		{
			title: 'Slug',
			dataIndex: 'slug',
			key: 'slug',
		},
		{
			title: 'Số bài viết sử dụng',
			dataIndex: 'postCount',
			key: 'postCount',
			align: 'center' as const,
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: Tag) => (
				<Space size='middle'>
					<Button type='link' onClick={() => showEditModal(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Xóa thẻ này?'
						description='Các bài viết gắn thẻ này sẽ không bị xóa nhưng sẽ mất liên kết thẻ.'
						onConfirm={() => {
							tagService.deleteTag(record.id);
							setData([...tagService.getTags()]);
							message.success('Đã xóa thẻ');
						}}
						okText='Xóa'
						cancelText='Hủy'
					>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: '10px' }}>
			<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<h2 style={{ margin: 0 }}>Quản lý danh mục Thẻ (Tags)</h2>
				<Button type='primary' onClick={showAddModal}>
					+ Thêm thẻ mới
				</Button>
			</div>

			<Table dataSource={data} columns={columns} rowKey='id' bordered pagination={{ pageSize: 10 }} />

			<Modal
				title={editingTag ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
				open={isModalOpen}
				onOk={() => form.submit()}
				onCancel={() => setIsModalOpen(false)}
				okText='Xác nhận'
				cancelText='Hủy bỏ'
			>
				<Form form={form} layout='vertical' onFinish={handleSave} initialValues={{ name: '', slug: '' }}>
					<Form.Item
						name='name'
						label='Tên thẻ hiển thị'
						rules={[{ required: true, message: 'Vui lòng nhập tên thẻ!' }]}
					>
						<Input placeholder='Ví dụ: Lập trình React' />
					</Form.Item>

					<Form.Item name='slug' label='Đường dẫn (Slug)' rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
						<Input placeholder='Ví dụ: lap-trinh-react' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminTags;
