import React from 'react';
import { Avatar, Typography, Space, Tag } from 'antd';

const About: React.FC = () => (
	<div style={{ textAlign: 'center' }}>
		<Avatar size={128} src='https://api.dicebear.com/7.x/avataaars/svg?seed=Vinh' />
		<Typography.Title level={2}>Nguyễn Viết Vinh</Typography.Title>
		<Typography.Paragraph>IT Student at PTIT. Fullstack Web Developer & Security Enthusiast.</Typography.Paragraph>
		<Space>
			<Tag color='blue'>React</Tag>
			<Tag color='cyan'>TypeScript</Tag>
			<Tag color='geekblue'>Node.js</Tag>
		</Space>
	</div>
);

export default About;
