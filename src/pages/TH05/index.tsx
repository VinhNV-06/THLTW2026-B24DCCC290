import { Card, Row, Col } from 'antd';
import { clubs, applications } from './data';
import { countStatus } from './utils';

export default function Dashboard() {
	const stats = countStatus(applications);

	return (
		<Row gutter={16}>
			<Col span={6}>
				<Card>Số CLB: {clubs.length}</Card>
			</Col>
			<Col span={6}>
				<Card>Pending: {stats.pending}</Card>
			</Col>
			<Col span={6}>
				<Card>Approved: {stats.approved}</Card>
			</Col>
			<Col span={6}>
				<Card>Rejected: {stats.rejected}</Card>
			</Col>
		</Row>
	);
}
