import React, { useState } from 'react';
import { List, Rate, Card, Tag, Typography, Space, Input, Button, message } from 'antd';
import { initialReviews, initialStaff } from './mockData';
import { ReviewItem } from './types';

const { Text, Paragraph } = Typography;

const Reviews: React.FC = () => {
	const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
	const [replyText, setReplyText] = useState<{ [key: number]: string }>({});

	const handleReply = (id: number) => {
		if (!replyText[id]) return;
		const newReviews = reviews.map((r) => (r.id === id ? { ...r, reply: replyText[id] } : r));
		setReviews(newReviews);
		message.success('Đã gửi phản hồi!');
	};

	return (
		<div style={{ padding: '24px' }}>
			<Typography.Title level={3}>Phản hồi từ Khách hàng</Typography.Title>
			<List
				itemLayout='vertical'
				dataSource={reviews}
				renderItem={(item) => {
					const staff = initialStaff.find((s) => s.id === item.staffId);
					return (
						<Card style={{ marginBottom: 16 }}>
							<Space direction='vertical' style={{ width: '100%' }}>
								<Space style={{ justifyContent: 'space-between', width: '100%' }}>
									<Text strong>
										Nhân viên: <Tag color='blue'>{staff?.name}</Tag>
									</Text>
									<Text type='secondary'>{item.createdAt}</Text>
								</Space>
								<Rate disabled defaultValue={item.rating} />
								<Paragraph>"{item.comment}"</Paragraph>

								{item.reply ? (
									<div style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
										<Text strong>Phản hồi của cửa hàng:</Text>
										<Paragraph style={{ margin: 0 }}>{item.reply}</Paragraph>
									</div>
								) : (
									<Space.Compact style={{ width: '100%' }}>
										<Input
											placeholder='Nhập phản hồi...'
											onChange={(e) => setReplyText({ ...replyText, [item.id]: e.target.value })}
										/>
										<Button type='primary' onClick={() => handleReply(item.id)}>
											Trả lời
										</Button>
									</Space.Compact>
								)}
							</Space>
						</Card>
					);
				}}
			/>
		</div>
	);
};

export default Reviews;
