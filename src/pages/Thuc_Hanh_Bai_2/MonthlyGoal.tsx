import React from 'react';
import { Table, Progress, InputNumber, Card, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Subject, MonthlyGoal, StudySession } from './types';

const { Text } = Typography;

interface Props {
	subjects: Subject[];
	goals: MonthlyGoal[];
	sessions: StudySession[];
	onUpdateGoals: (goals: MonthlyGoal[]) => void;
}

const MonthlyGoalManager: React.FC<Props> = ({ subjects, goals, sessions, onUpdateGoals }) => {
	const currentMonth = new Date().toISOString().slice(0, 7);

	const handleGoalChange = (subjectId: string, value: number | null) => {
		const targetMinutes = value ?? 0;
		const existingIndex = goals.findIndex((g) => g.subjectId === subjectId && g.month === currentMonth);
		const newGoals = [...goals];
		if (existingIndex > -1) {
			newGoals[existingIndex] = { ...newGoals[existingIndex], targetMinutes };
		} else {
			newGoals.push({ month: currentMonth, subjectId, targetMinutes });
		}
		onUpdateGoals(newGoals);
	};

	const columns: ColumnsType<Subject> = [
		{
			title: 'Môn học',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Mục tiêu (phút)',
			key: 'goal',
			render: (_: unknown, record: Subject) => (
				<InputNumber
					min={0}
					value={goals.find((g) => g.subjectId === record.id && g.month === currentMonth)?.targetMinutes ?? 0}
					onChange={(val) => handleGoalChange(record.id, val)}
				/>
			),
		},
		{
			title: 'Tiến độ',
			key: 'progress',
			render: (_: unknown, record: Subject) => {
				const goal = goals.find((g) => g.subjectId === record.id && g.month === currentMonth)?.targetMinutes ?? 0;
				const learned = sessions
					.filter((s) => s.subjectId === record.id && s.date.startsWith(currentMonth))
					.reduce((sum, s) => sum + s.duration, 0);
				const percent = goal > 0 ? Math.round((learned / goal) * 100) : 0;

				return (
					<div style={{ width: 150 }}>
						<Progress percent={percent} size='small' status={percent >= 100 ? 'success' : 'active'} />
						<Text type='secondary' style={{ fontSize: '12px' }}>
							{learned}/{goal} phút
						</Text>
					</div>
				);
			},
		},
	];

	return (
		<Card title={`Mục tiêu tháng ${currentMonth}`} className='shadow-sm'>
			<Table dataSource={subjects} columns={columns} rowKey='id' pagination={false} size='middle' />
		</Card>
	);
};

export default MonthlyGoalManager;
