import React, { useState } from 'react';
import {
	ProTable,
	ModalForm,
	ProFormText,
	ProFormSelect,
	ProFormDatePicker,
	ProFormTimePicker,
	ProColumns,
} from '@ant-design/pro-components';
import { Button, message, Tag } from 'antd';
import { AppointmentItem, StaffItem, ServiceItem } from './types';
import { initialAppointments, initialStaff, initialServices } from './mockData';
import { checkBookingLogic } from './utils';
import moment from 'moment';

const Appointments: React.FC = () => {
	const [data, setData] = useState<AppointmentItem[]>(initialAppointments);

	const columns: ProColumns<AppointmentItem>[] = [
		{ title: 'Khách hàng', dataIndex: 'customerName' },
		{
			title: 'Nhân viên',
			dataIndex: 'staffId',
			renderText: (id: number) => initialStaff.find((s) => s.id === id)?.name,
		},
		{ title: 'Ngày', dataIndex: 'date', valueType: 'date' },
		{ title: 'Giờ', dataIndex: 'startTime' },
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			valueEnum: {
				pending: { text: 'Chờ duyệt', status: 'Default' },
				confirmed: { text: 'Đã xác nhận', status: 'Processing' },
				completed: { text: 'Hoàn thành', status: 'Success' },
				cancelled: { text: 'Đã hủy', status: 'Error' },
			},
		},
	];

	return (
		<ProTable<AppointmentItem>
			headerTitle='Danh sách đặt lịch'
			dataSource={data}
			columns={columns}
			rowKey='id'
			toolBarRender={() => [
				<ModalForm<AppointmentItem>
					title='Tạo lịch hẹn mới'
					trigger={<Button type='primary'>Đặt lịch</Button>}
					onFinish={async (values: any) => {
						const newBooking: AppointmentItem = {
							...values,
							id: Date.now(),
							date: moment(values.date).format('YYYY-MM-DD'),
							startTime: moment(values.startTime).format('HH:mm'),
							status: 'pending',
						};

						const error = checkBookingLogic(newBooking, data, initialStaff);
						if (error) {
							message.error(error);
							return false;
						}

						setData([...data, newBooking]);
						message.success('Đặt lịch thành công');
						return true;
					}}
				>
					<ProFormText name='customerName' label='Tên khách hàng' rules={[{ required: true }]} />
					<ProFormSelect
						name='staffId'
						label='Chọn nhân viên'
						options={initialStaff.map((s) => ({ label: s.name, value: s.id }))}
					/>
					<ProFormSelect
						name='serviceId'
						label='Dịch vụ'
						options={initialServices.map((s) => ({ label: s.name, value: s.id }))}
					/>
					<ProFormDatePicker name='date' label='Ngày hẹn' />
					<ProFormTimePicker name='startTime' label='Giờ bắt đầu' />
				</ModalForm>,
			]}
		/>
	);
};

export default Appointments;
