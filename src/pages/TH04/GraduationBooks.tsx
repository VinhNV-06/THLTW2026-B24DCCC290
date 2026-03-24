import React, { useState } from 'react';
import { ProTable, ModalForm, ProFormDigit } from '@ant-design/pro-components';
import { books as initialBooks } from './mockData';
import type { GraduationBook } from './data';

export default () => {
	const [books, setBooks] = useState<GraduationBook[]>(initialBooks);

	return (
		<ProTable<GraduationBook>
			rowKey='id'
			dataSource={books}
			search={false}
			headerTitle='Sổ văn bằng'
			toolBarRender={() => [
				<ModalForm<{ year: number }>
					key='add'
					title='Mở sổ'
					trigger={<a>+ Thêm</a>}
					onFinish={async (values) => {
						setBooks([
							...books,
							{
								id: Date.now().toString(),
								year: values.year,
								currentNo: 1,
							},
						]);
						return true;
					}}
				>
					<ProFormDigit name='year' label='Năm' rules={[{ required: true }]} />
				</ModalForm>,
			]}
			columns={[
				{ title: 'Năm', dataIndex: 'year' },
				{ title: 'Số hiện tại', dataIndex: 'currentNo' },
			]}
		/>
	);
};
