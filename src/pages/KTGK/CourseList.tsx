import React, { useState, useMemo } from 'react';
import { Table, Input, Select, Button, Space, Tag, Modal, message, Card } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Course, CourseStatus, Lecturer, CourseFormData } from './types';
import CourseForm from './CourseForm';

interface Props {
	courses: Course[];
	lecturers: Lecturer[];
	onAdd: (data: CourseFormData) => void;
	onEdit: (data: CourseFormData) => void;
	onDelete: (id: string) => void;
}

const CourseList: React.FC<Props> = ({ courses, lecturers, onAdd, onEdit, onDelete }) => {
	const [searchText, setSearchText] = useState('');
	const [filterLecturer, setFilterLecturer] = useState<string | null>(null);
	const [filterStatus, setFilterStatus] = useState<CourseStatus | null>(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingCourse, setEditingCourse] = useState<Course | null>(null);

	// Logic lọc dữ liệu
	const filteredData = useMemo(() => {
		return courses.filter((item) => {
			const matchSearch = item.name.toLowerCase().includes(searchText.toLowerCase());
			const matchLecturer = filterLecturer ? item.lecturerId === filterLecturer : true;
			const matchStatus = filterStatus ? item.status === filterStatus : true;
			return matchSearch && matchLecturer && matchStatus;
		});
	}, [courses, searchText, filterLecturer, filterStatus]);

	const handleDelete = (record: Course) => {
		if (record.studentCount > 0) {
			message.error(`Không thể xóa khóa học "${record.name}" vì vẫn còn học viên!`);
			return;
		}

		Modal.confirm({
			title: 'Xác nhận xóa',
			content: `Bạn có chắc chắn muốn xóa khóa học ${record.name}?`,
			okText: 'Xóa',
			okType: 'danger',
			onOk: () => onDelete(record.id),
		});
	};

	const columns = [
		{ title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
		{ title: 'Tên khóa học', dataIndex: 'name', key: 'name' },
		{
			title: 'Giảng viên',
			dataIndex: 'lecturerId',
			key: 'lecturerId',
			render: (id: string) => lecturers.find((l) => l.id === id)?.name,
		},
		{
			title: 'Học viên',
			dataIndex: 'studentCount',
			key: 'studentCount',
			sorter: (a: Course, b: Course) => a.studentCount - b.studentCount,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: CourseStatus) => {
				let color = status === CourseStatus.OPEN ? 'green' : status === CourseStatus.PAUSED ? 'orange' : 'red';
				return <Tag color={color}>{status}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: Course) => (
				<Space size='middle'>
					<Button
						icon={<EditOutlined />}
						onClick={() => {
							setEditingCourse(record);
							setIsModalOpen(true);
						}}
					/>
					<Button icon={<DeleteOutlined />} danger onClick={() => handleDelete(record)} />
				</Space>
			),
		},
	];

	return (
		<Card
			title='Quản lý khóa học'
			extra={
				<Button
					type='primary'
					icon={<PlusOutlined />}
					onClick={() => {
						setEditingCourse(null);
						setIsModalOpen(true);
					}}
				>
					Thêm mới
				</Button>
			}
		>
			<Space style={{ marginBottom: 16 }} wrap>
				<Input
					placeholder='Tìm tên khóa học...'
					prefix={<SearchOutlined />}
					onChange={(e) => setSearchText(e.target.value)}
					style={{ width: 200 }}
				/>
				<Select placeholder='Lọc giảng viên' allowClear style={{ width: 180 }} onChange={setFilterLecturer}>
					{lecturers.map((l) => (
						<Select.Option key={l.id} value={l.id}>
							{l.name}
						</Select.Option>
					))}
				</Select>
				<Select placeholder='Lọc trạng thái' allowClear style={{ width: 150 }} onChange={setFilterStatus}>
					<Select.Option value={CourseStatus.OPEN}>OPEN</Select.Option>
					<Select.Option value={CourseStatus.PAUSED}>PAUSED</Select.Option>
					<Select.Option value={CourseStatus.CLOSED}>CLOSED</Select.Option>
				</Select>
			</Space>

			<Table columns={columns} dataSource={filteredData} rowKey='id' pagination={{ pageSize: 5 }} />

			<CourseForm
				visible={isModalOpen}
				onCancel={() => setIsModalOpen(false)}
				lecturers={lecturers}
				existingCourses={courses}
				initialValues={editingCourse}
				onSave={(values) => {
					if (editingCourse) onEdit(values);
					else onAdd(values);
					setIsModalOpen(false);
				}}
			/>
		</Card>
	);
};

export default CourseList;
