import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { BookOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons';
import { Course, Lecturer } from './types';

interface Props {
	courses: Course[];
	lecturers: Lecturer[];
}

const Statistics: React.FC<Props> = ({ courses, lecturers }) => {
	const totalStudents = courses.reduce((sum, c) => sum + c.studentCount, 0);

	return (
		<div style={{ marginTop: 16 }}>
			<Row gutter={16}>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic
							title='Tổng số khóa học'
							value={courses.length}
							prefix={<BookOutlined />}
							valueStyle={{ color: '#3f51b5' }}
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic
							title='Tổng số giảng viên'
							value={lecturers.length}
							prefix={<UserOutlined />}
							valueStyle={{ color: '#cf1322' }}
						/>
					</Card>
				</Col>
				<Col span={8}>
					<Card bordered={false}>
						<Statistic
							title='Tổng số học viên'
							value={totalStudents}
							prefix={<TeamOutlined />}
							valueStyle={{ color: '#3f8600' }}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default Statistics;
