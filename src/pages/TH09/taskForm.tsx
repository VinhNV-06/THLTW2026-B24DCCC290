import React from 'react';
import { Form, Input, DatePicker, Select, Button, Space } from 'antd';
import { Task, Priority, TaskStatus } from './types';
import dayjs from 'dayjs';

interface Props {
	onSave: (values: any) => void;
	initialValues?: Task;
}

const TaskForm: React.FC<Props> = ({ onSave, initialValues }) => {
	const [form] = Form.useForm();

	const handleSubmit = (values: any) => {
		onSave({
			...values,
			deadline: values.deadline.format('YYYY-MM-DD'),
		});
	};

	return (
		<Form
			form={form}
			layout='vertical'
			onFinish={handleSubmit}
			initialValues={
				initialValues
					? {
							...initialValues,
							deadline: dayjs(initialValues.deadline),
					  }
					: { status: 'TODO', priority: 'MEDIUM' }
			}
		>
			<Form.Item name='name' label='Tên công việc' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
				<Input />
			</Form.Item>
			<Form.Item name='description' label='Mô tả'>
				<Input.TextArea />
			</Form.Item>
			<Form.Item name='deadline' label='Hạn chót' rules={[{ required: true, message: 'Chọn ngày hạn!' }]}>
				<DatePicker style={{ width: '100%' }} />
			</Form.Item>
			<Form.Item name='priority' label='Mức độ ưu tiên'>
				<Select>
					<Select.Option value='HIGH'>HIGH</Select.Option>
					<Select.Option value='MEDIUM'>MEDIUM</Select.Option>
					<Select.Option value='LOW'>LOW</Select.Option>
				</Select>
			</Form.Item>
			<Form.Item name='status' label='Trạng thái'>
				<Select>
					<Select.Option value='TODO'>TODO</Select.Option>
					<Select.Option value='IN_PROGRESS'>IN PROGRESS</Select.Option>
					<Select.Option value='DONE'>DONE</Select.Option>
				</Select>
			</Form.Item>
			<Form.Item name='tags' label='Tags (phân cách bằng dấu phẩy)'>
				<Select mode='tags' placeholder='Chọn hoặc nhập tags' />
			</Form.Item>
			<Form.Item>
				<Space style={{ width: '100%', justifyContent: 'flex-end' }}>
					<Button type='primary' htmlType='submit'>
						Lưu lại
					</Button>
				</Space>
			</Form.Item>
		</Form>
	);
};

export default TaskForm;
