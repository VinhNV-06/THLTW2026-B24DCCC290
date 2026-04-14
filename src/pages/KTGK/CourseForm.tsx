import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select, message } from 'antd';
import { Course, CourseFormData, CourseStatus, Lecturer } from './types';

interface Props {
	visible: boolean;
	onCancel: () => void;
	onSave: (values: CourseFormData) => void;
	initialValues?: Course | null;
	lecturers: Lecturer[];
	existingCourses: Course[];
}

const CourseForm: React.FC<Props> = ({ visible, onCancel, onSave, initialValues, lecturers, existingCourses }) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (visible) {
			if (initialValues) {
				form.setFieldsValue(initialValues);
			} else {
				form.resetFields();
			}
		}
	}, [visible, initialValues, form]);

	const handleSubmit = async () => {
		try {
			const values = await form.validateFields();

			const isDuplicate = existingCourses.some(
				(c) => c.name.toLowerCase() === values.name.toLowerCase() && c.id !== initialValues?.id,
			);

			if (isDuplicate) {
				form.setFields([{ name: 'name', errors: ['Tên khóa học này đã tồn tại!'] }]);
				return;
			}

			onSave({ ...values, id: initialValues?.id });
		} catch (error) {
			console.error('Validate failed:', error);
		}
	};

	return (
		<Modal
			title={initialValues ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
			open={visible}
			onCancel={onCancel}
			onOk={handleSubmit}
			okText='Lưu'
			cancelText='Hủy'
			destroyOnClose
		>
			<Form form={form} layout='vertical'>
				<Form.Item
					name='name'
					label='Tên khóa học'
					rules={[
						{ required: true, message: 'Vui lòng nhập tên!' },
						{ max: 100, message: 'Tối đa 100 ký tự!' },
					]}
				>
					<Input placeholder='Nhập tên khóa học' />
				</Form.Item>

				<Form.Item
					name='lecturerId'
					label='Giảng viên'
					rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
				>
					<Select placeholder='Chọn giảng viên'>
						{lecturers.map((l) => (
							<Select.Option key={l.id} value={l.id}>
								{l.name}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item
					name='studentCount'
					label='Số lượng học viên'
					rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
				>
					<InputNumber min={0} style={{ width: '100%' }} />
				</Form.Item>

				<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
					<Select>
						<Select.Option value={CourseStatus.OPEN}>OPEN</Select.Option>
						<Select.Option value={CourseStatus.PAUSED}>PAUSED</Select.Option>
						<Select.Option value={CourseStatus.CLOSED}>CLOSED</Select.Option>
					</Select>
				</Form.Item>

				<Form.Item name='description' label='Mô tả' rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}>
					<Input.TextArea rows={4} placeholder='Nhập mô tả khóa học' />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default CourseForm;
