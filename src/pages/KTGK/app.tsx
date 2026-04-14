import React, { useState } from 'react';
import { ConfigProvider, Layout, message } from 'antd';
import { useLocation } from 'umi'; 
import { INITIAL_COURSES, LECTURERS } from './data';
import { Course, CourseFormData } from './types';
import CourseList from './CourseList';
import LecturerList from './LecturerList';
import Statistics from './Statistics';

const { Content } = Layout;

const App: React.FC = () => {
	const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
	const location = useLocation(); 

	const handleAdd = (formData: CourseFormData) => {
		const newCourse: Course = {
			...formData,
			id: `C${courses.length + 1}`,
		};
		setCourses([...courses, newCourse]);
		message.success('Thêm khóa học thành công!');
	};

	const handleEdit = (formData: CourseFormData) => {
		setCourses(courses.map((c) => (c.id === formData.id ? { ...c, ...formData } : c)));
		message.success('Cập nhật khóa học thành công!');
	};

	const handleDelete = (id: string) => {
		setCourses(courses.filter((c) => c.id !== id));
		message.success('Xóa khóa học thành công!');
	};

	const renderContent = () => {
		const path = location.pathname;

		switch (path) {
			case '/ktgk/list':
				return (
					<CourseList
						courses={courses}
						lecturers={LECTURERS}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
					/>
				);
			case '/ktgk/lecturers':
				return <LecturerList />;
			case '/ktgk/statistics':
				return <Statistics courses={courses} lecturers={LECTURERS} />;
			default:
				return (
					<CourseList
						courses={courses}
						lecturers={LECTURERS}
						onAdd={handleAdd}
						onEdit={handleEdit}
						onDelete={handleDelete}
					/>
				);
		}
	};

	return (
		<ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
			<Layout style={{ background: 'transparent' }}>
				<Content>{renderContent()}</Content>
			</Layout>
		</ConfigProvider>
	);
};

export default App;
