import React from 'react';
import { Layout, Progress, Card, Row, Col, Typography, Statistic, Alert, Divider } from 'antd';
import { useItinerary } from './hooks';
import { FAKE_DESTINATIONS } from './fakeData';
import { calculateBudget } from './utils';

const { Title, Text } = Typography;
const BUDGET_LIMIT = 1500;

const BudgetPage: React.FC = () => {
	const { items } = useItinerary();
	const budget = calculateBudget(items, FAKE_DESTINATIONS);

	const isOverBudget = budget.total > BUDGET_LIMIT;
	const percent = Math.min((budget.total / BUDGET_LIMIT) * 100, 100);

	return (
		<Layout style={{ padding: '24px', background: '#fff' }}>
			<Title level={2}>Budget Management</Title>

			{isOverBudget && (
				<Alert
					message='Warning: Over Budget!'
					description={`Your plan exceeds the limit of $${BUDGET_LIMIT}. Please remove some destinations.`}
					type='error'
					showIcon
					style={{ marginBottom: 24 }}
				/>
			)}

			<Row gutter={[16, 16]}>
				<Col xs={24} md={12}>
					<Card title='Total Spending'>
						<Progress
							type='dashboard'
							percent={Math.round(percent)}
							strokeColor={isOverBudget ? '#ff4d4f' : '#52c41a'}
						/>
						<Statistic title='Current Total' value={budget.total} prefix='$' suffix={`/ ${BUDGET_LIMIT}`} />
					</Card>
				</Col>

				<Col xs={24} md={12}>
					<Card title='Expense Breakdown'>
						<Text>Food</Text>
						<Progress
							percent={Math.round((budget.food / budget.total || 0) * 100)}
							status='active'
							strokeColor='#1890ff'
						/>
						<Divider style={{ margin: '12px 0' }} />
						<Text>Hotel</Text>
						<Progress
							percent={Math.round((budget.hotel / budget.total || 0) * 100)}
							status='active'
							strokeColor='#722ed1'
						/>
						<Divider style={{ margin: '12px 0' }} />
						<Text>Transport</Text>
						<Progress
							percent={Math.round((budget.transport / budget.total || 0) * 100)}
							status='active'
							strokeColor='#faad14'
						/>
					</Card>
				</Col>
			</Row>
		</Layout>
	);
};

export default BudgetPage;
