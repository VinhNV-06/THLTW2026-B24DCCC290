import React, { useState } from 'react';
import { Layout, Row, Col, Card, Select, Button, Rate, Tag, Typography, Space, Input } from 'antd';
import { FAKE_DESTINATIONS } from './fakeData';
import { useItinerary } from './hooks';
import { DestinationType, Destination } from './types';
import { formatCurrency } from './utils';

const { Content } = Layout;
const { Title, Text } = Typography;

const HomePage: React.FC = () => {
	const { addItem } = useItinerary();
	const [filter, setFilter] = useState<DestinationType | 'all'>('all');
	const [sortBy, setSortBy] = useState<'price' | 'rating'>('rating');

	const filteredData = FAKE_DESTINATIONS.filter((d) => filter === 'all' || d.type === filter).sort(
		(a, b) => b[sortBy] - a[sortBy],
	);

	return (
		<Layout style={{ padding: '24px', background: '#fff' }}>
			<Title level={2}>Explore Destinations</Title>

			<Space style={{ marginBottom: 24 }} wrap>
				<Select defaultValue='all' style={{ width: 150 }} onChange={(val: any) => setFilter(val)}>
					<Select.Option value='all'>All Types</Select.Option>
					<Select.Option value='beach'>Beach</Select.Option>
					<Select.Option value='mountain'>Mountain</Select.Option>
					<Select.Option value='city'>City</Select.Option>
				</Select>
				<Select defaultValue='rating' style={{ width: 150 }} onChange={(val: any) => setSortBy(val)}>
					<Select.Option value='rating'>Top Rated</Select.Option>
					<Select.Option value='price'>Lowest Price</Select.Option>
				</Select>
			</Space>

			<Row gutter={[16, 16]}>
				{filteredData.map((item) => (
					<Col xs={24} sm={12} md={8} lg={6} key={item.id}>
						<Card
							hoverable
							cover={<img alt={item.name} src={item.image} style={{ height: 200, objectFit: 'cover' }} />}
							actions={[
								<Button type='primary' onClick={() => addItem(item.id)}>
									Add to Itinerary
								</Button>,
							]}
						>
							<Card.Meta
								title={item.name}
								description={
									<>
										<Tag color='blue'>{item.type.toUpperCase()}</Tag> <Text type='secondary'>{item.location}</Text>
									</>
								}
							/>
							<div style={{ marginTop: 12 }}>
								<Text strong style={{ fontSize: 18 }}>
									{formatCurrency(item.price)}
								</Text>
								<div style={{ marginTop: 4 }}>
									<Rate disabled defaultValue={item.rating} allowHalf style={{ fontSize: 14 }} />
								</div>
							</div>
						</Card>
					</Col>
				))}
			</Row>
		</Layout>
	);
};

export default HomePage;
