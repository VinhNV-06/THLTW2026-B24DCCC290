import React, { useState, useEffect } from 'react';
import { Table, Button, Popconfirm, Tag, Space, Modal, Form, Input, Select, message } from 'antd';
import { Post } from './post.type';
import { postService } from './post.service';
import { tagService } from './tag.service';

const AdminPosts: React.FC = () => {
	const [data, setData] = useState<Post[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingPost, setEditingPost] = useState<Post | null>(null);
	const [form] = Form.useForm();

	// Load dữ liệu khi vào trang
	useEffect(() => {
		setData(postService.getPosts());
	}, []);

	// Mở modal để thêm mới
	const showAddModal = () => {
		setEditingPost(null);
		form.resetFields();
		setIsModalOpen(true);
	};

	// Mở modal để sửa
	const showEditModal = (record: Post) => {
		setEditingPost(record);
		form.setFieldsValue(record);
		setIsModalOpen(true);
	};

	// Xử lý Lưu (Thêm hoặc Sửa)
	const handleSave = (values: any) => {
		const postData: Post = {
			...values,
			id: editingPost ? editingPost.id : Date.now().toString(),
			viewCount: editingPost ? editingPost.viewCount : 0,
			createdAt: editingPost ? editingPost.createdAt : new Date().toISOString().split('T')[0],
			author: 'Nguyễn Viết Vinh', // Mặc định tác giả
		};

		postService.savePost(postData);
		setData(postService.getPosts());
		setIsModalOpen(false);
		message.success(editingPost ? 'Cập nhật bài viết thành công!' : 'Thêm bài viết mới thành công!');
	};

	const columns = [
		{ title: 'Tiêu đề', dataIndex: 'title', key: 'title', width: '30%' },
		{
			title: 'Thẻ (Tags)',
			dataIndex: 'tags',
			render: (tags: string[]) => (
				<>
					{tags.map((t) => (
						<Tag color='blue' key={t}>
							{t}
						</Tag>
					))}
				</>
			),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			render: (s: string) => <Tag color={s === 'published' ? 'green' : 'gold'}>{s.toUpperCase()}</Tag>,
		},
		{ title: 'Lượt xem', dataIndex: 'viewCount', key: 'viewCount' },
		{
			title: 'Hành động',
			render: (_: any, record: Post) => (
				<Space>
					<Button type='link' onClick={() => showEditModal(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Bạn có chắc muốn xóa bài này?'
						onConfirm={() => {
							postService.deletePost(record.id);
							setData(postService.getPosts());
							message.success('Đã xóa bài viết');
						}}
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
		<div>
			<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<h2 style={{ margin: 0 }}>Quản lý bài viết</h2>
				<Button type='primary' onClick={showAddModal}>
					+ Thêm bài mới
				</Button>
			</div>

			<Table dataSource={data} columns={columns} rowKey='id' bordered />

			<Modal
				title={editingPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
				open={isModalOpen}
				onOk={() => form.submit()}
				onCancel={() => setIsModalOpen(false)}
				width={800}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical' onFinish={handleSave}>
					<Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
						<Input placeholder='Nhập tiêu đề bài viết' />
					</Form.Item>

					<Form.Item name='slug' label='Slug (đường dẫn)' rules={[{ required: true }]}>
						<Input placeholder='vi-du-bai-viet-1' />
					</Form.Item>

					<Form.Item name='summary' label='Mô tả ngắn' rules={[{ required: true }]}>
						<Input.TextArea rows={2} />
					</Form.Item>

					<Form.Item name='content' label='Nội dung (Markdown)' rules={[{ required: true }]}>
						<Input.TextArea rows={6} placeholder='Nhập nội dung bài viết...' />
					</Form.Item>

					<div style={{ display: 'flex', gap: '16px' }}>
						<Form.Item name='tags' label='Chọn Tags' style={{ flex: 1 }} rules={[{ required: true }]}>
							<Select mode='multiple' placeholder='Chọn các tag liên quan'>
								{tagService.getTags().map((t) => (
									<Select.Option key={t.id} value={t.id}>
										{t.name}
									</Select.Option>
								))}
							</Select>
						</Form.Item>

						<Form.Item name='status' label='Trạng thái' style={{ width: '200px' }} initialValue='published'>
							<Select>
								<Select.Option value='published'>Công khai</Select.Option>
								<Select.Option value='draft'>Bản nháp</Select.Option>
							</Select>
						</Form.Item>
					</div>

					<Form.Item name='thumbnail' label='Link ảnh bìa (Thumbnail URL)'>
						<Input placeholder='https://picsum.photos/...' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminPosts;
