import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { initialAppointments, initialServices } from './mockData';

const Dashboard: React.FC = () => {
  const totalRevenue = initialAppointments
    .filter(ap => ap.status === 'completed')
    .reduce((acc, curr) => {
      const service = initialServices.find(s => s.id === curr.serviceId);
      return acc + (service?.price || 0);
    }, 0);

  return (
    <div style={{ background: '#f0f2f5', padding: '24px', minHeight: '100vh' }}>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Doanh thu hoàn thành" value={totalRevenue} suffix="VND" precision={0} valueStyle={{ color: '#3f8600' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Lịch hẹn mới" value={initialAppointments.filter(a => a.status === 'pending').length} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng khách hàng" value={new Set(initialAppointments.map(a => a.customerName)).size} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;