import React from 'react';
import { Layout, List, Button, Typography, Space, Empty, Card, Badge, Row,Col } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, DeleteOutlined, CalendarOutlined } from '@ant-design/icons';
import { useItinerary } from './hooks';
import { FAKE_DESTINATIONS } from './fakeData';
import { calculateBudget } from './utils';

const { Title, Text } = Typography;

const ItineraryPage: React.FC = () => {
	const { items, loading, removeItem, moveItem } = useItinerary();

	const getDest = (id: string) => FAKE_DESTINATIONS.find((d) => d.id === id);
	const budget = calculateBudget(items, FAKE_DESTINATIONS);

	return (
		<Layout style={{ padding: '24px', background: '#f0f2f5', minHeight: '80vh' }}>
			<Title level={2}>Your Travel Plan</Title>

			<div style={{ marginBottom: 20 }}>
				<Card>
					<Space size='large'>
						<Badge status='processing' text={`Total Items: ${items.length}`} />
						<Badge status='warning' text={`Estimated Cost: $${budget.total}`} />
					</Space>
				</Card>
			</div>

			{items.length === 0 ? (
				<Empty description='No destinations in your itinerary' />
			) : (
				<List
					loading={loading}
					dataSource={items}
					renderItem={(item, index) => {
						const dest = getDest(item.destinationId);
						if (!dest) return null;
						return (
							<List.Item>
								<Card style={{ width: '100%' }}>
									<Row gutter={16} align='middle'>
										<Col flex='50px'>
											<Title level={4} style={{ margin: 0 }}>
												#{index + 1}
											</Title>
										</Col>
										<Col flex='auto'>
											<Text strong style={{ fontSize: 16 }}>
												{dest.name}
											</Text>
											<br />
											<Text type='secondary'>
												<CalendarOutlined /> Day {item.day} - {dest.location}
											</Text>
										</Col>
										<Col>
											<Space>
												<Button
													icon={<ArrowUpOutlined />}
													onClick={() => moveItem(item.id, 'up')}
													disabled={index === 0}
												/>
												<Button
													icon={<ArrowDownOutlined />}
													onClick={() => moveItem(item.id, 'down')}
													disabled={index === items.length - 1}
												/>
												<Button danger icon={<DeleteOutlined />} onClick={() => removeItem(item.id)} />
											</Space>
										</Col>
									</Row>
								</Card>
							</List.Item>
						);
					}}
				/>
			)}
		</Layout>
	);
};

export default ItineraryPage;
