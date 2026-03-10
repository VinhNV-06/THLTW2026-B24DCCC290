import React from 'react';
import {
	ProForm,
	ProFormList,
	ProFormGroup,
	ProFormSelect,
	ProFormText,
	ProFormDigit,
} from '@ant-design/pro-components';
import { Card, message, Divider, Typography } from 'antd';
import { ExamStructure, Question } from './typings';
import { SUBJECT_MAP } from './data';

const { Text } = Typography;

interface ExamCreatorProps {
	questionBank: Question[];
}

const ExamCreator: React.FC<ExamCreatorProps> = ({ questionBank }) => {
	const handleGenerate = (values: ExamStructure) => {
		let finalExam: Question[] = [];
		let errorMessage: string[] = [];
		values.requirements.forEach((req) => {
			const pool = questionBank.filter(
				(q) =>
					q.subjectId === values.subjectId &&
					q.knowledgeBlockId === req.knowledgeBlockId &&
					q.difficulty === req.difficulty,
			);

			if (pool.length < req.quantity) {
				errorMessage.push(`${req.knowledgeBlockId} (${req.difficulty})`);
			} else {
				const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, req.quantity);
				finalExam.push(...picked);
			}
		});

		if (errorMessage.length > 0) {
			message.error(`Thiếu câu hỏi tại: ${errorMessage.join(', ')}`);
		} else if (finalExam.length === 0) {
			message.warning('Vui lòng thêm yêu cầu cấu trúc đề!');
		} else {
			message.success(`Tạo thành công đề thi với ${finalExam.length} câu hỏi!`);
			console.log('Danh sách câu hỏi trong đề:', finalExam);
		}
	};

	return (
		<Card bordered={false} style={{ marginTop: 16 }}>
			<ProForm<ExamStructure>
				onFinish={async (v) => handleGenerate(v)}
				submitter={{
					searchConfig: { submitText: 'Bắt đầu tạo đề tự động' },
				}}
			>
				<ProFormGroup title='Thông tin chung'>
					<ProFormText
						name='name'
						label='Tên đề thi'
						placeholder='Nhập tên đề...'
						width='md'
						rules={[{ required: true }]}
					/>
					<ProFormSelect
						name='subjectId'
						label='Môn học áp dụng'
						valueEnum={SUBJECT_MAP}
						width='md'
						rules={[{ required: true }]}
					/>
				</ProFormGroup>

				<Divider orientation='left'>Thiết lập cấu trúc câu hỏi</Divider>
				<Text type='secondary'>Đề thi sẽ được bốc ngẫu nhiên dựa trên các điều kiện dưới đây.</Text>

				<ProFormList
					name='requirements'
					initialValue={[{}]}
					creatorButtonProps={{ creatorButtonText: 'Thêm dòng yêu cầu' }}
				>
					<ProFormGroup>
						<ProFormText
							name='knowledgeBlockId'
							label='Khối kiến thức'
							placeholder='VD: Tổng quan'
							width='sm'
							rules={[{ required: true }]}
						/>
						<ProFormSelect
							name='difficulty'
							label='Độ khó'
							options={['Dễ', 'Trung bình', 'Khó', 'Rất khó']}
							width='xs'
							rules={[{ required: true }]}
						/>
						<ProFormDigit name='quantity' label='Số lượng' width='xs' min={1} rules={[{ required: true }]} />
					</ProFormGroup>
				</ProFormList>
			</ProForm>
		</Card>
	);
};

export default ExamCreator;
