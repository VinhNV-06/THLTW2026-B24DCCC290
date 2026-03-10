import React, { useState } from 'react';
import {
	ProTable,
	ModalForm,
	ProFormText,
	ProFormSelect,
	ProFormTextArea,
	ProColumns,
} from '@ant-design/pro-components';
import { Tabs, Button, message } from 'antd';
import { PlusOutlined, DatabaseOutlined, FormOutlined } from '@ant-design/icons';
import { SUBJECT_MAP, DIFFICULTY_ENUM, MOCK_QUESTIONS } from './data';
import ExamCreator from './ExamCreator';
import { Question } from './typings';

const QuestionManager: React.FC = () => {
	const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);
	const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

	const columns: ProColumns<Question>[] = [
		{
			title: 'Mã CH',
			dataIndex: 'code',
			width: 100,
		},
		{
			title: 'Môn học',
			dataIndex: 'subjectId',
			valueEnum: SUBJECT_MAP,
			valueType: 'select',
		},
		{
			title: 'Khối kiến thức',
			dataIndex: 'knowledgeBlockId',
		},
		{
			title: 'Nội dung',
			dataIndex: 'content',
			ellipsis: true,
			search: false,
		},
		{
			title: 'Mức độ',
			dataIndex: 'difficulty',
			valueEnum: DIFFICULTY_ENUM,
		},
		{
			title: 'Thao tác',
			valueType: 'option',
			render: (_, record) => [
				<a key='edit' onClick={() => setEditingQuestion(record)}>
					Sửa
				</a>,
			],
		},
	];

	const TableTab = (
		<ProTable<Question>
			columns={columns}
			headerTitle='Ngân hàng câu hỏi tự luận'
			dataSource={questions}
			rowKey='id'
			search={{ labelWidth: 'auto' }}
			toolBarRender={() => [
				<ModalForm<Question>
					key='add_question'
					title='Thêm câu hỏi mới'
					open={!!editingQuestion}
					initialValues={editingQuestion || {}}
					onOpenChange={(open) => {
						if (!open) setEditingQuestion(null);
					}}
					onFinish={async (values) => {
						const updated = questions.map((q) => (q.id === editingQuestion?.id ? { ...q, ...values } : q));

						setQuestions(updated);
						message.success('Đã cập nhật câu hỏi');
						setEditingQuestion(null);
						return true;
					}}
					trigger={
						<Button type='primary' icon={<PlusOutlined />}>
							Thêm câu hỏi
						</Button>
					}
					onFinish={async (values) => {
						const newQuestion: Question = {
							...values,
							id: Date.now().toString(),
						};
						setQuestions([...questions, newQuestion]);
						message.success('Đã cập nhật ngân hàng câu hỏi');
						return true;
					}}
				>
					<ProFormText name='code' label='Mã câu hỏi' rules={[{ required: true, message: 'Vui lòng nhập mã!' }]} />
					<ProFormSelect name='subjectId' label='Môn học' valueEnum={SUBJECT_MAP} rules={[{ required: true }]} />
					<ProFormText name='knowledgeBlockId' label='Khối kiến thức' rules={[{ required: true }]} />
					<ProFormSelect
						name='difficulty'
						label='Mức độ'
						options={Object.keys(DIFFICULTY_ENUM)}
						rules={[{ required: true }]}
					/>
					<ProFormTextArea name='content' label='Nội dung câu hỏi' rules={[{ required: true, min: 5 }]} />
				</ModalForm>,
			]}
		/>
	);

	return (
		<div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
			<div style={{ background: '#fff', padding: '0 24px 24px 24px', borderRadius: '8px' }}>
				<Tabs
					items={[
						{
							key: '1',
							label: (
								<span>
									<DatabaseOutlined /> Ngân hàng câu hỏi
								</span>
							),
							children: TableTab,
						},
						{
							key: '2',
							label: (
								<span>
									<FormOutlined /> Tạo đề thi tự động
								</span>
							),
							children: <ExamCreator questionBank={questions} />,
						},
					]}
				/>
			</div>
		</div>
	);
};

export default QuestionManager;
