import component from "@/locales/en-US/component";
import route from "mock/route";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/LapTrinhWeb2',
		name: 'Thực hành 1',
		component: './LapTrinhWeb2/table',
	},
	{
		path: '/baitap2',
		name: 'Bài tập 2',
		component: './Bai2/index',
	},
	{
		path: '/ThucHanhBai1',
		name: 'Thực hành Bài 1',
		component: './Thuc_Hanh_Bai_1/index',
	},
	{
		path: '/ThucHanhBai2',
		name: 'Thực hành Bài 2',
		component: './Thuc_Hanh_Bai_2/StudyManager',
	},
	{
		path: '/TH02_B1',
		name: 'Thực hành buổi 2 bài 1 ',
		component: './TH02_B1/index',
	},
	{
		path: '/TH02_B2',
		name: 'Danh mục Môn học ',
		component: './TH02_B2/QuestionManager',
	},
	
	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
