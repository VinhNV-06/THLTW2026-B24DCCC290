import React from 'react';
import { Layout, Menu } from 'antd';
import { Link } from 'umi';

const { Header, Content, Footer } = Layout;

const MainLayout: React.FC = (props: any) => {
	const menuItems = [
		{ key: 'home', label: <Link to='/'>Trang chủ</Link> },
		{ key: 'about', label: <Link to='/about'>Giới thiệu</Link> },
		{ key: 'admin', label: <Link to='/admin/posts'>Quản trị</Link> },
	];

	return (
		<Layout style={{ minHeight: '100vh' }}>
			<Header>
				<Menu theme='dark' mode='horizontal' defaultSelectedKeys={['home']} items={menuItems} />
			</Header>
			<Content style={{ padding: '24px 50px' }}>
				<div style={{ background: '#fff', padding: 24, borderRadius: 8, minHeight: 280 }}>
					{props.children}
				</div>
			</Content>
			<Footer style={{ textAlign: 'center' }}>Vinh Blog ©2026 - PTIT IT Student</Footer>
		</Layout>
	);
};

export default MainLayout;
