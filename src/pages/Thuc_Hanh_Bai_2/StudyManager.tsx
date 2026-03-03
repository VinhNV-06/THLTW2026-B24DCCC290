import React, { useState, useEffect } from 'react';
import {
	Layout,
	Row,
	Col,
	Button,
	Modal,
	Form,
	Input,
	DatePicker,
	Select,
	List,
	Typography,
	Divider,
	Card,
	InputNumber,
	message,
} from 'antd';
import { HistoryOutlined, PlusOutlined } from '@ant-design/icons';
import SubjectManager from './SubjectManager';
import MonthlyGoalManager from './MonthlyGoal';
import { Subject, StudySession, MonthlyGoal } from './types';
import dayjs from 'dayjs';

const { Content } = Layout;
const { Title } = Typography;

interface SessionFormValues {
	subjectId: string;
	date: dayjs.Dayjs;
	duration: number;
	content?: string;
	notes?: string;
}

function loadFromStorage<T>(key: string, fallback: T): T {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : fallback;
	} catch {
		return fallback;
	}
}

const StudyManager: React.FC = () => {
	const [subjects, setSubjects] = useState<Subject[]>(() => loadFromStorage<Subject[]>('subjects', []));
	const [sessions, setSessions] = useState<StudySession[]>(() => loadFromStorage<StudySession[]>('sessions', []));
	const [goals, setGoals] = useState<MonthlyGoal[]>(() => loadFromStorage<MonthlyGoal[]>('goals', []));

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [form] = Form.useForm<SessionFormValues>();

	useEffect(() => {
		try {
			localStorage.setItem('subjects', JSON.stringify(subjects));
			localStorage.setItem('sessions', JSON.stringify(sessions));
			localStorage.setItem('goals', JSON.stringify(goals));
		} catch {
			message.error('Không thể lưu dữ liệu vào bộ nhớ!');
		}
	}, [subjects, sessions, goals]);

	const handleRemoveSubject = (subjectId: string) => {
		setSessions((prev) => prev.filter((s) => s.subjectId !== subjectId));
		setGoals((prev) => prev.filter((g) => g.subjectId !== subjectId));
	};

	const handleAddSession = (values: SessionFormValues) => {
		try {
			const newSession: StudySession = {
				id: Date.now().toString(),
				subjectId: values.subjectId,
				date: values.date.format('YYYY-MM-DD HH:mm'),
				duration: values.duration,
				content: values.content || '',
				notes: values.notes || '',
			};
			setSessions((prev) => [newSession, ...prev]);
			setIsModalOpen(false);
			form.resetFields();
			message.success('Đã lưu nhật ký học tập!');
		} catch {
			message.error('Có lỗi xảy ra khi lưu dữ liệu!');
		}
	};

	return (
		<div
			style={{
				padding: 24,
				minHeight: '100%',
				display: 'flex',
				flexDirection: 'column',
			}}
		>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					marginBottom: 24,
				}}
			>
				<Title level={2}>Theo dõi lịch học</Title>
				<Button type='primary' icon={<PlusOutlined />} size='large' onClick={() => setIsModalOpen(true)}>
					Ghi nhật ký học
				</Button>
			</div>

			<div style={{ flex: 1 }}>
				<Row gutter={[24, 24]}>
					<Col xs={24} md={8}>
						<SubjectManager subjects={subjects} onUpdate={setSubjects} onRemoveSubject={handleRemoveSubject} />
						<Divider />

						<Card
							title={
								<span>
									<HistoryOutlined /> 5 buổi học gần nhất
								</span>
							}
						>
							<List
								dataSource={[...sessions].sort((a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf()).slice(0, 5)}
								renderItem={(item) => (
									<List.Item>
										<List.Item.Meta
											title={subjects.find((s) => s.id === item.subjectId)?.name || 'Môn học ẩn'}
											description={`${item.date} - ${item.duration} phút`}
										/>
									</List.Item>
								)}
							/>
						</Card>
					</Col>

					<Col xs={24} md={16}>
						<MonthlyGoalManager subjects={subjects} goals={goals} sessions={sessions} onUpdateGoals={setGoals} />
					</Col>
				</Row>
			</div>

			<Modal
				title='Thêm lịch sử học tập'
				visible={isModalOpen}
				onCancel={() => setIsModalOpen(false)}
				footer={null}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={handleAddSession} initialValues={{ date: dayjs() }}>
					<Form.Item name='subjectId' label='Môn học' rules={[{ required: true, message: 'Vui lòng chọn môn học!' }]}>
						<Select placeholder='Chọn môn học đã tạo'>
							{subjects.map((s) => (
								<Select.Option key={s.id} value={s.id}>
									{s.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item name='date' label='Thời gian' rules={[{ required: true, message: 'Chọn thời gian học!' }]}>
						<DatePicker showTime style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item
						name='duration'
						label='Thời lượng (phút)'
						rules={[{ required: true, message: 'Nhập số phút học!' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>

					<Form.Item name='content' label='Nội dung đã học'>
						<Input.TextArea rows={3} />
					</Form.Item>

					<Button type='primary' htmlType='submit' block size='large'>
						Lưu vào hệ thống
					</Button>
				</Form>
			</Modal>
		</div>
	);
};

export default StudyManager;
