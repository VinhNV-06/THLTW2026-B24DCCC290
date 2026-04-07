import React from 'react';
import { Layout, Typography, List, Card, Tag, Rate, Button, Space, Row, Col } from 'antd';
import { EnvironmentOutlined, DollarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { FAKE_DESTINATIONS } from './fakeData';
import { useItinerary } from './hooks';
import { formatCurrency } from './utils';
import { Destination } from './types';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

const DestinationsPage: React.FC = () => {
	const { addItem } = useItinerary();

	return (
		<Content style={{ padding: '24px', background: '#fff' }}>
			<Title level={2}>Khám phá Điểm đến</Title>
			<Paragraph type='secondary'>
				Tìm kiếm và lựa chọn những địa điểm tuyệt vời cho hành trình tiếp theo của bạn.
			</Paragraph>

			<List
				grid={{ gutter: 24, xs: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 3 }}
				dataSource={FAKE_DESTINATIONS}
				renderItem={(item: Destination) => (
					<List.Item>
						<Card
							hoverable
							cover={<img alt={item.name} src={item.image} style={{ height: 250, objectFit: 'cover' }} />}
						>
							<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
								<Title level={4} style={{ margin: 0 }}>
									{item.name}
								</Title>
								<Tag color='cyan'>{item.type.toUpperCase()}</Tag>
							</div>

							<Space direction='vertical' style={{ width: '100%', marginTop: 12 }}>
								<Text type='secondary'>
									<EnvironmentOutlined /> {item.location}
								</Text>
								<Paragraph ellipsis={{ rows: 2 }}>{item.description}</Paragraph>

								<Row>
									<Col span={12}>
										<Text strong>
											<DollarOutlined /> {formatCurrency(item.price)}
										</Text>
									</Col>
									<Col span={12}>
										<Text strong>
											<ClockCircleOutlined /> {item.duration} ngày
										</Text>
									</Col>
								</Row>

								<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
									<Rate disabled defaultValue={item.rating} allowHalf style={{ fontSize: 14 }} />
									<Button type='primary' onClick={() => addItem(item.id)}>
										Thêm vào lịch trình
									</Button>
								</div>
							</Space>
						</Card>
					</List.Item>
				)}
			/>
		</Content>
	);
};

export default DestinationsPage;
