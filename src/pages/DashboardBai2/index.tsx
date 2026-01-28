import React, { useMemo } from 'react';
import { Card, Statistic, Row, Col, Progress, Badge } from 'antd';

const Dashboard = ({ products = [], orders = [] }) => {
	// ===== TÍNH TOÁN =====
	const totalProducts = products.length;

	const totalInventoryValue = useMemo(() => {
		return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
	}, [products]);

	const totalOrders = orders.length;

	const revenue = useMemo(() => {
		return orders.filter((o) => o.status === 'Hoàn thành').reduce((sum, o) => sum + o.totalAmount, 0);
	}, [orders]);

	const orderStatusCount = useMemo(() => {
		return orders.reduce((acc, o) => {
			acc[o.status] = (acc[o.status] || 0) + 1;
			return acc;
		}, {} as Record<string, number>);
	}, [orders]);

	const completedPercent =
		totalOrders === 0 ? 0 : Math.round(((orderStatusCount['Hoàn thành'] || 0) / totalOrders) * 100);

	return (
		<>
			<Row gutter={[16, 16]}>
				<Col span={6}>
					<Card>
						<Statistic title='Tổng sản phẩm' value={totalProducts} />
					</Card>
				</Col>

				<Col span={6}>
					<Card>
						<Statistic
							title='Giá trị tồn kho'
							value={totalInventoryValue}
							formatter={(v) => `${Number(v).toLocaleString()} đ`}
						/>
					</Card>
				</Col>

				<Col span={6}>
					<Card>
						<Statistic title='Tổng đơn hàng' value={totalOrders} />
					</Card>
				</Col>

				<Col span={6}>
					<Card>
						<Statistic title='Doanh thu' value={revenue} formatter={(v) => `${Number(v).toLocaleString()} đ`} />
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
				<Col span={12}>
					<Card title='Tỷ lệ đơn hàng hoàn thành'>
						<Progress percent={completedPercent} status='active' />
					</Card>
				</Col>

				<Col span={12}>
					<Card title='Đơn hàng theo trạng thái'>
						<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
							{Object.entries(orderStatusCount).map(([status, count]) => (
								<Badge
									key={status}
									color={
										status === 'Hoàn thành'
											? 'green'
											: status === 'Chờ xử lý'
											? 'orange'
											: status === 'Đang giao'
											? 'blue'
											: 'red'
									}
									text={`${status}: ${count} đơn`}
								/>
							))}
						</div>
					</Card>
				</Col>
			</Row>
		</>
	);
};

export default Dashboard;
