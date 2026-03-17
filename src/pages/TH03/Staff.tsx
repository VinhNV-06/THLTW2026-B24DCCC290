import React, { useState } from 'react';
import { ProTable, ModalForm, ProFormText, ProFormDigit, ProColumns } from '@ant-design/pro-components';
import { Button, message, Space, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { StaffItem } from './types';
import { initialStaff } from './mockData'; 

const Staff: React.FC = () => {
  const [dataSource, setDataSource] = useState<StaffItem[]>(initialStaff);

  const columns: ProColumns<StaffItem>[] = [
    { title: 'Tên nhân viên', dataIndex: 'name', copyable: true },
    { title: 'Vị trí', dataIndex: 'role' },
    { 
      title: 'Ngày làm việc', 
      dataIndex: 'workingDays',
      render: (_, record) => (
        <Space>{record.workingDays.map(day => <Tag key={day} color="blue">{day}</Tag>)}</Space>
      )
    },
    { title: 'Giới hạn/Ngày', dataIndex: 'maxCustomersPerDay', align: 'center' },
    { title: 'Đánh giá', dataIndex: 'rating', render: (val) => `${val} ⭐` },
    {
      title: 'Thao tác',
      valueType: 'option',
      render: (_, record) => [
        <a key="edit">Sửa</a>,
        <a key="delete" style={{ color: 'red' }} onClick={() => setDataSource(dataSource.filter(i => i.id !== record.id))}>Xóa</a>,
      ],
    },
  ];

  return (
    <ProTable<StaffItem>
      headerTitle="Hệ thống Nhân sự"
      rowKey="id"
      dataSource={dataSource}
      columns={columns}
      search={false}
      toolBarRender={() => [
        <ModalForm<StaffItem>
          title="Thêm nhân viên"
          trigger={<Button type="primary"><PlusOutlined /> Thêm mới</Button>}
          onFinish={async (values) => {
            setDataSource([...dataSource, { ...values, id: Date.now(), rating: 5 }]);
            message.success('Đã thêm nhân viên');
            return true;
          }}
        >
          <ProFormText name="name" label="Họ tên" rules={[{ required: true }]} />
          <ProFormText name="role" label="Chức vụ" />
          <ProFormDigit name="maxCustomersPerDay" label="Số khách tối đa" />
        </ModalForm>
      ]}
    />
  );
};

export default Staff;