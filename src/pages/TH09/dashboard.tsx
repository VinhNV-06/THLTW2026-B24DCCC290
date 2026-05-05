import React, { useState, useEffect } from 'react';
import { Card, Col, Row, Statistic, Typography } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ProjectOutlined } from '@ant-design/icons';
import { getTasks } from './storage';
import { Task } from './types';
import dayjs from 'dayjs';

const Dashboard: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);

	useEffect(() => {
		setTasks(getTasks());
	}, []);

	const stats = {
		total: tasks.length,
		completed: tasks.filter((t) => t.status === 'DONE').length,
		overdue: tasks.filter((t) => t.status !== 'DONE' && dayjs(t.deadline).isBefore(dayjs(), 'day')).length,
	};

	return (
		<div style={{ padding: '24px' }}>
			<Typography.Title level={2}>Dashboard Quản Lý Công Việc</Typography.Title>
			<Row gutter={16}>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic title='Tổng công việc' value={stats.total} prefix={<ProjectOutlined />} color='#1890ff' />
					</Card>
				</Col>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic
							title='Đã hoàn thành'
							value={stats.completed}
							prefix={<CheckCircleOutlined />}
							valueStyle={{ color: '#3f8600' }}
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic
							title='Quá hạn'
							value={stats.overdue}
							prefix={<ClockCircleOutlined />}
							valueStyle={{ color: '#cf1322' }}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default Dashboard;
