import React from 'react';
import { Pagination } from 'antd';

interface Props {
	current: number;
	total: number;
	pageSize: number;
	onChange: (page: number) => void;
}

const PaginationCustom: React.FC<Props> = ({ current, total, pageSize, onChange }) => (
	<div style={{ marginTop: 30, textAlign: 'center' }}>
		<Pagination current={current} total={total} pageSize={pageSize} onChange={onChange} showSizeChanger={false} />
	</div>
);

export default PaginationCustom;
