import component from '@/locales/en-US/component';
import route from 'mock/route';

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
		path: '/th03',
		name: 'TH03 - Quản lý Đặt lịch',

		routes: [
			{
				path: '/th03',
				redirect: '/th03/dashboard',
			},
			{
				path: '/th03/dashboard',
				name: 'Báo cáo Thống kê',

				component: './TH03/Dashboard',
			},
			{
				path: '/th03/staff',
				name: 'Quản lý Nhân viên',

				component: './TH03/Staff',
			},
			{
				path: '/th03/services',
				name: 'Danh mục Dịch vụ',

				component: './TH03/Services',
			},
			{
				path: '/th03/appointments',
				name: 'Lịch hẹn Khách hàng',

				component: './TH03/Appointments',
			},
			{
				path: '/th03/reviews',
				name: 'Đánh giá & Phản hồi',

				component: './TH03/Reviews',
			},
		],
	},
	{
		path: '/th04',
		name: 'TH04 - Quản lý Văn bằng',
		routes: [
			{
				path: '/th04',
				redirect: '/th04/books',
			},
			{
				path: '/th04/books',
				name: 'Quản lý Sổ văn bằng',
				component: './TH04/GraduationBooks',
			},
			{
				path: '/th04/decisions',
				name: 'Quyết định tốt nghiệp',
				component: './TH04/Decisions',
			},
			{
				path: '/th04/config',
				name: 'Cấu hình biểu mẫu',
				component: './TH04/FormConfig',
			},
			{
				path: '/th04/diplomas',
				name: 'Thông tin văn bằng',
				component: './TH04/Diplomas',
			},
			{
				path: '/th04/search',
				name: 'Tra cứu văn bằng',
				component: './TH04/Search',
			},
		],
	},
	{
		path: '/th05',
		name: 'TH05 - Quản lý Câu lạc bộ',
		routes: [
			{
				path: '/th05',
				redirect: '/th05/clubs',
			},
			{
				path: '/th05/clubs',
				name: 'Danh sách Câu lạc bộ',
				component: './TH05/clubs',
			},
			{
				path: '/th05/applications',
				name: 'Quản lý Đơn đăng ký',
				component: './TH05/applications',
			},
			{
				path: '/th05/members',
				name: 'Quản lý Thành viên',
				component: './TH05/members',
			},
			{
				path: '/th05/statistics',
				name: 'Báo cáo & Thống kê',
				component: './TH05/index',
			},
		],
	},
	{
		path: '/th06',
		name: 'Quản lý Du lịch',
		routes: [
			{
				path: '/th06',
				redirect: '/th06/home',
			},
			{
				path: '/th06/home',
				name: 'Trang chủ',
				component: './TH06/index',
			},
			{
				path: '/th06/destinations',
				name: 'Khám phá điểm đến',
				component: './TH06/destinations',
			},
			{
				path: '/th06/itinerary',
				name: 'Lịch trình cá nhân',
				component: './TH06/itinerary',
			},
			{
				path: '/th06/budget',
				name: 'Quản lý ngân sách',
				component: './TH06/budget',
			},
			{
				path: '/th06/admin',
				name: 'Quản trị hệ thống',
				component: './TH06/admin',
			},
		],
	},
	{
		path: '/ktgk',
		name: 'Quản lý Khóa học',
		icon: 'book',
		routes: [
			{
				path: '/ktgk',
				redirect: '/ktgk/list',
			},
			{
				path: '/ktgk/list',
				name: 'Danh sách khóa học',
				component: './KTGK/app',
			},
			{
				path: '/ktgk/lecturers',
				name: 'Danh sách giảng viên',
				component: './KTGK/app',
			},
			{
				path: '/ktgk/statistics',
				name: 'Thống kê đào tạo',
				component: './KTGK/app',
			},
		],
	},
	{
		path: '/th07',
		name: 'TH07 - Blog Cá Nhân',
		routes: [
			{
				path: '/th07',
				redirect: '/th07/home',
			},
			{
				path: '/th07/home',
				name: 'Trang chủ Blog',
				component: './TH07/Home',
			},
			{
				path: '/th07/about',
				name: 'Giới thiệu',
				component: './TH07/About',
			},
			{
				path: '/th07/admin-posts',
				name: 'Quản lý bài viết',
				component: './TH07/AdminPosts',
			},
			{
				path: '/th07/admin-tags',
				name: 'Quản lý thẻ',
				component: './TH07/AdminTags',
			},
			{
				path: '/th07/post/:slug',
				name: 'Chi tiết bài viết',
				hideInMenu: true,
				component: './TH07/PostDetail',
			},
		],
	},
	{
		path: '/th09',
		name: 'TH09 - Kanban Board',
		routes: [
			{
				path: '/th09',
				redirect: '/th09/dashboard',
			},
			{
				path: '/th09/dashboard',
				name: 'Dashboard Thống Kê',
				component: './TH09/dashboard',
			},
			{
				path: '/th09/kanban',
				name: 'Bảng Kanban',
				component: './TH09/kanban',
			},
			{
				path: '/th09/tasks',
				name: 'Quản lý Công việc',
				component: './TH09/tasks',
			},
		],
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
