import React, { useState, useEffect } from 'react';
import { Table, Tag, Space, Button, Input, Select, Modal, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { getTasks, saveTasks } from './storage';
import { Task, TaskStatus, Priority } from './types';
import TaskForm from './taskForm';
import dayjs from 'dayjs';

const TaskList: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [searchText, setSearchText] = useState('');
	const [filterStatus, setFilterStatus] = useState<TaskStatus | 'ALL'>('ALL');
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

	useEffect(() => {
		setTasks(getTasks());
	}, []);

	const handleDelete = (id: string) => {
		const newTasks = tasks.filter((t) => t.id !== id);
		setTasks(newTasks);
		saveTasks(newTasks);
		message.success('Xóa thành công');
	};

	const handleSave = (values: any) => {
		let newTasks: Task[];
		if (editingTask) {
			newTasks = tasks.map((t) => (t.id === editingTask.id ? { ...t, ...values } : t));
		} else {
			const newTask: Task = { ...values, id: Date.now().toString() };
			newTasks = [...tasks, newTask];
		}
		setTasks(newTasks);
		saveTasks(newTasks);
		setIsModalOpen(false);
		setEditingTask(undefined);
	};

	const filteredData = tasks
		.filter((t) => (filterStatus === 'ALL' ? true : t.status === filterStatus))
		.filter((t) => t.name.toLowerCase().includes(searchText.toLowerCase()));

	const columns = [
		{ title: 'Tên Task', dataIndex: 'name', key: 'name' },
		{
			title: 'Hạn chót',
			dataIndex: 'deadline',
			key: 'deadline',
			sorter: (a: Task, b: Task) => dayjs(a.deadline).unix() - dayjs(b.deadline).unix(),
		},
		{
			title: 'Ưu tiên',
			dataIndex: 'priority',
			key: 'priority',
			render: (p: Priority) => <Tag color={p === 'HIGH' ? 'red' : 'blue'}>{p}</Tag>,
		},
		{ title: 'Trạng thái', dataIndex: 'status', key: 'status' },
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: Task) => (
				<Space size='middle'>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setEditingTask(record);
							setIsModalOpen(true);
						}}
					/>
					<Button danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: '24px' }}>
			<Space style={{ marginBottom: 16 }}>
				<Input placeholder='Tìm tên task...' onChange={(e) => setSearchText(e.target.value)} />
				<Select defaultValue='ALL' style={{ width: 120 }} onChange={setFilterStatus}>
					<Select.Option value='ALL'>Tất cả</Select.Option>
					<Select.Option value='TODO'>Cần làm</Select.Option>
					<Select.Option value='IN_PROGRESS'>Đang làm</Select.Option>
					<Select.Option value='DONE'>Hoàn thành</Select.Option>
				</Select>
				<Button
					type='primary'
					icon={<PlusOutlined />}
					onClick={() => {
						setEditingTask(undefined);
						setIsModalOpen(true);
					}}
				>
					Thêm mới
				</Button>
			</Space>

			<Table columns={columns} dataSource={filteredData} rowKey='id' />

			<Modal
				title={editingTask ? 'Sửa Task' : 'Thêm Task'}
				open={isModalOpen}
				onCancel={() => setIsModalOpen(false)}
				footer={null}
				destroyOnClose
			>
				<TaskForm onSave={handleSave} initialValues={editingTask} />
			</Modal>
		</div>
	);
};

export default TaskList;
