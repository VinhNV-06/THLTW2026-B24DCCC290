import React, { useState } from 'react';
import {
	Table,
	Popconfirm,
	message,
	Button,
	Space,
	Input,
	Tag,
	Modal,
	Form,
	FormProps,
	InputNumber,
	Tabs,
	Select,
	Slider,
	DatePicker,
} from 'antd';
import { DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import title from '@/locales/vi-VN/global/title';
import data from '@/utils/data';
import { keyBy, values } from 'lodash';
import Dashboard from '../DashboardBai2';

const { Search } = Input;
const { TabPane } = Tabs;

const ProductFormManager = () => {
	const [originProducts, setOriginProducts] = useState([
		{ id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
		{ id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
		{ id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
		{ id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
		{ id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
		{ id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
		{ id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
		{ id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
	]);

	const [products, setProducts] = useState(originProducts);
	const [currentPage, setCurrentPage] = useState(1);
	const pageSize = 5;
	const [categoryFilter, setCategoryFilter] = useState(null);
	const [priceRange, setPriceRange] = useState([0, 50000000]);
	const [statusFilter, setStatusFilter] = useState(null);

	const [isModalOpen, setIsModalOpen] = useState(false);
	const showModal = () => {
		setIsModalOpen(true);
	};



	const handleCancel = () => {
		form.resetFields();
		setEditingProduct(null);
		setIsModalOpen(false);
	};
	const [form] = Form.useForm();
	const [editingProduct, setEditingProduct] = useState(null);

	const handleEdit = (record) => {
		setEditingProduct({ ...record });
		setIsModalOpen(true);

		form.setFieldsValue({ ...record });
	};

	const handleDelete = (id) => {
		const newData = originProducts.filter((item) => item.id !== id);
		setOriginProducts(newData);
		setProducts(newData);
		message.success('Đã xóa sản phẩm thành công!');
	};
	interface ProductFormType {
		name: string;
		category: string;
		price: number;
		quantity: number;
	}

	const onFinish = (values: ProductFormType) => {
		const newData = originProducts.map((item) => (item.id === editingProduct.id ? { ...item, ...values } : item));

		setOriginProducts(newData);
		setProducts(newData);
		setIsModalOpen(false);
		message.success('Cập nhật sản phẩm thành công!');
	};

	const onFinishFailed: FormProps<ProductFormType>['onFinishFailed'] = (errorInfo) => {
		console.log('Failed:', errorInfo);
	};
	const applyFilters = ({ category = categoryFilter, price = priceRange, status = statusFilter, keyword = '' }) => {
		let result = [...originProducts];

		
		if (keyword) {
			result = result.filter((p) => p.name.toLowerCase().includes(keyword.toLowerCase()));
		}


		if (category) {
			result = result.filter((p) => p.category === category);
		}


		result = result.filter((p) => p.price >= price[0] && p.price <= price[1]);

	
		if (status) {
			result = result.filter((p) => {
				if (status === 'in') return p.quantity > 10;
				if (status === 'low') return p.quantity > 0 && p.quantity <= 10;
				if (status === 'out') return p.quantity === 0;
				return true;
			});
		}

		setProducts(result);
	};
	const handleSearch = (value) => {
		applyFilters({ keyword: value });
	};

	const columns = [
		{
			title: <span style={{ fontWeight: 600 }}>STT</span>,
			dataIndex: 'id',
			key: 'id',
			render: (value, record, index) => (currentPage - 1) * pageSize + index + 1,
		},
		{
			title: <span style={{ fontWeight: 600 }}>Tên sản phẩm</span>,
			dataIndex: 'name',
			key: 'name',
			render: (text: string) => <span style={{ color: 'red' }}>{text}</span>,
			sorter: (a, b) => a.name.localeCompare(b.name),
		},
		{
			title: <span style={{ fontWeight: 600 }}>Danh mục</span>,
			dataIndex: 'category',
			key: 'category',
		},
		{
			title: <span style={{ fontWeight: 600 }}>Giá</span>,
			dataIndex: 'price',
			key: 'price',
			render: (price) => price?.toLocaleString() + ' đ',
			sorter: (a, b) => a.price - b.price,
		},
		{
			title: <span style={{ fontWeight: 600 }}>Số lượng tồn kho</span>,
			dataIndex: 'quantity',
			key: 'quantity',
			sorter: (a, b) => a.quantity - b.quantity,
		},
		{
			title: <span style={{ fontWeight: 600 }}>Trạng thái</span>,
			key: 'status',
			render: (value, record) => {
				const qty = record.quantity;
				if (qty === 0) {
					return <Tag color='red'>Hết hàng</Tag>;
				} else if (qty >= 1 && qty <= 10) {
					return <Tag color='orange'>Sắp hết hàng</Tag>;
				} else {
					return <Tag color='green'>Còn hàng</Tag>;
				}
			},
		},
		{
			title: <span style={{ fontWeight: 600 }}>Thao tác</span>,
			dataIndex: 'actions',
			key: 'actions',
			render: (value, record) => (
				<Space size='middle'>
					<Button type='text' style={{ color: 'red' }} onClick={() => handleEdit(record)}>
						Sửa
					</Button>

					<Popconfirm title='Bạn có chắc chắn muốn xóa sản phẩm này không?' onConfirm={() => handleDelete(record.id)}>
						<Button type='primary'>Xóa</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const [originOrders, setOriginOrders] = useState([
		{
			id: 'DH001',
			customerName: 'Nguyễn Văn A',
			phone: '0912345678',
			address: '123 Nguyễn Huệ, Q1, TP.HCM',
			products: [
				{
					productId: 1,
					productName: 'Laptop Dell XPS 13',
					quantity: 1,
					price: 25000000,
				},
			],
			totalAmount: 25000000,
			status: 'Chờ xử lý',
			createdAt: '2024-01-15',
		},
	]);
	//
	const columnsOrders = [
		{
			title: 'Mã đơn hàng',
			dataIndex: 'id',
			key: 'id',
		},
		{
			title: 'Tên khách hàng',
			dataIndex: 'customerName',
			key: 'customerName',
		},
		{
			title: 'Số sản phẩm',
			key: 'totalItems',
			render: (_, record) => record.products.reduce((sum, p) => sum + p.quantity, 0),
		},
		{
			title: 'Tổng tiền',
			dataIndex: 'totalAmount',
			key: 'totalAmount',
			render: (price) => price.toLocaleString() + ' ₫',
		},
		{
			title: 'Trạng thái',
			key: 'status',
			render: (_, record) => (
				<Select
					value={record.status}
					style={{ width: 150 }}
					onChange={(value) => handleChangeOrderStatus(record.id, value)}
				>
					<Select.Option value='Chờ xử lý'>
						<Tag color='orange'>Chờ xử lý</Tag>
					</Select.Option>
					<Select.Option value='Đang giao'>
						<Tag color='blue'>Đang giao</Tag>
					</Select.Option>
					<Select.Option value='Hoàn thành'>
						<Tag color='green'>Hoàn thành</Tag>
					</Select.Option>
					<Select.Option value='Đã hủy'>
						<Tag color='red'>Đã hủy</Tag>
					</Select.Option>
				</Select>
			),
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			key: 'createdAt',
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Button type='link' onClick={() => openDetail(record)}>
					Xem chi tiết
				</Button>
			),
		},
	];


	const [open, setOpen] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState(null);
	const [orders, setOrders] = useState(originOrders);
	const [orderKeyword, setOrderKeyword] = useState('');
	const [orderStatus, setOrderStatus] = useState(null);
	const [orderDateRange, setOrderDateRange] = useState([]);
	// ===== TẠO ĐƠN HÀNG =====
	const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
	const [orderForm] = Form.useForm();
	const [selectedProducts, setSelectedProducts] = useState([]);
	const openDetail = (order) => {
		setSelectedOrder(order); 
		setOpen(true); 
	};
	const closeDetail = () => {
		setOpen(false);
		setSelectedOrder(null);
	};



	const calculateTotalAmount = (items) => {
		return items.reduce((sum, item) => {
			return sum + item.quantity * item.price;
		}, 0);
	};

	    const handleDeleteOrder = (orderId: string) => {
		const orderToDelete = originOrders.find((o) => o.id === orderId);

		if (!orderToDelete) return;


		if (orderToDelete.status === 'Hoàn thành') {
			const restoredProducts = originProducts.map((p) => {
				const item = orderToDelete.products.find((op) => op.productId === p.id);
				if (!item) return p;
				return { ...p, quantity: p.quantity + item.quantity };
			});

			setOriginProducts(restoredProducts);
			setProducts(restoredProducts);
		}

		const newOrders = originOrders.filter((o) => o.id !== orderId);
		setOriginOrders(newOrders);
		setOrders(newOrders);

		message.success('Đã xóa đơn hàng');
	};

	const handleChangeOrderStatus = (orderId: string, newStatus: string) => {
		const updatedOrders = originOrders.map((order) => {
			if (order.id !== orderId) return order;


			if (order.status === newStatus) return order;




			if (newStatus === 'Hoàn thành' && order.status !== 'Hoàn thành') {
				const updatedProducts = originProducts.map((p) => {
					const item = order.products.find((op) => op.productId === p.id);
					if (!item) return p;
					return { ...p, quantity: p.quantity - item.quantity };
				});

				setOriginProducts(updatedProducts);
				setProducts(updatedProducts);
			}


			if (newStatus === 'Đã hủy' && order.status !== 'Đã hủy') {
				const restoredProducts = originProducts.map((p) => {
					const item = order.products.find((op) => op.productId === p.id);
					if (!item) return p;
					return { ...p, quantity: p.quantity + item.quantity };
				});

				setOriginProducts(restoredProducts);
				setProducts(restoredProducts);
			}

			return { ...order, status: newStatus };
		});

		setOriginOrders(updatedOrders);
		setOrders(updatedOrders);

		message.success('Cập nhật trạng thái đơn hàng thành công');
	};


	const handleCreateOrder = (values: any) => {
		const { customerName, phone, address, items } = values;


		for (let item of items) {
			const product = originProducts.find((p) => p.id === item.productId);
			if (!product || item.quantity > product.quantity) {
				message.error(`Số lượng ${product?.name} vượt tồn kho (Hiện có: ${product?.quantity})`);
				return;
			}
		}


		const newOrder = {
			id: `DH${String(originOrders.length + 1).padStart(3, '0')}`,
			customerName,
			phone,
			address,
			products: items.map((item) => {
				const product = originProducts.find((p) => p.id === item.productId);
				return {
					productId: item.productId,
					productName: product.name,
					quantity: item.quantity,
					price: product.price,
				};
			}),
			totalAmount: calculateTotalAmount(
				items.map((item) => {
					const product = originProducts.find((p) => p.id === item.productId);
					return { ...item, price: product.price };
				}),
			),
			status: 'Chờ xử lý',
			createdAt: new Date().toISOString().split('T')[0],
		};


		const updatedProducts = originProducts.map((p) => {
			const orderedItem = items.find((i) => i.productId === p.id);
			if (!orderedItem) return p;
			return {
				...p,
				quantity: p.quantity - orderedItem.quantity,
			};
		});

		setOriginOrders([...originOrders, newOrder]);
		setOrders([...orders, newOrder]);
		setOriginProducts(updatedProducts);
		applyFilters({});

		setIsOrderModalOpen(false);
		orderForm.resetFields();
		message.success('Tạo đơn hàng thành công!');
	};

	const openCreateOrderModal = () => {
		orderForm.resetFields();
		setSelectedProducts([]);
		setIsOrderModalOpen(true);
	};
	const applyOrderFilters = ({ keyword = orderKeyword, status = orderStatus, dateRange = orderDateRange }) => {
		let result = [...originOrders];


		if (keyword) {
			const lower = keyword.toLowerCase();
			result = result.filter((o) => o.id.toLowerCase().includes(lower) || o.customerName.toLowerCase().includes(lower));
		}

		if (status) {
			result = result.filter((o) => o.status === status);
		}


		if (dateRange && dateRange.length === 2) {
			const [start, end] = dateRange;
			result = result.filter((o) => {
				const created = new Date(o.createdAt);
				return created >= start.startOf('day').toDate() && created <= end.endOf('day').toDate();
			});
		}

		setOrders(result);
	};

	return (
		<div>
			<Dashboard products={originProducts} orders={originOrders} />
			<Tabs defaultActiveKey='1'>
				<TabPane tab='Quản lý sản phẩm' key='1'>
					<Space>
						<Search
							placeholder='Tìm kiếm sản phẩm'
							onSearch={handleSearch}
							style={{ width: 200 }}
							enterButton={<SearchOutlined />}
						></Search>
						<Select
							placeholder='Danh mục'
							allowClear
							style={{ width: 160 }}
							onChange={(value) => {
								setCategoryFilter(value);
								applyFilters({ category: value });
							}}
						>
							<Select.Option value='Laptop'>Laptop</Select.Option>
							<Select.Option value='Điện thoại'>Điện thoại</Select.Option>
							<Select.Option value='Máy tính bảng'>Máy tính bảng</Select.Option>
							<Select.Option value='Phụ kiện'>Phụ kiện</Select.Option>
						</Select>
						<Select
							placeholder='Trạng thái'
							allowClear
							style={{ width: 160 }}
							onChange={(value) => {
								setStatusFilter(value);
								applyFilters({ status: value });
							}}
						>
							<Select.Option value='in'>Còn hàng</Select.Option>
							<Select.Option value='low'>Sắp hết</Select.Option>
							<Select.Option value='out'>Hết hàng</Select.Option>
						</Select>
						<div style={{ width: 260 }}>
							<span>Giá:</span>
							<Slider
								range
								min={0}
								max={50000000}
								step={1000000}
								value={priceRange}
								onChange={(value) => {
									setPriceRange(value);
									applyFilters({ price: value });
								}}
								tooltip={{ formatter: (v) => v.toLocaleString() }}
							/>
						</div>
					</Space>
					<Table
						dataSource={products}
						columns={columns}
						rowKey='id'
						pagination={{
							pageSize,
							current: currentPage,
							onChange: (page) => setCurrentPage(page),
						}}
					/>
				</TabPane>
				<TabPane tab='Quản lý đơn hàng' key='2'>
					<Space style={{ marginBottom: 16 }} wrap>
						<Input
							placeholder='Tìm mã đơn / tên khách hàng'
							allowClear
							style={{ width: 240 }}
							onChange={(e) => {
								setOrderKeyword(e.target.value);
								applyOrderFilters({ keyword: e.target.value });
							}}
						/>

						<Select
							placeholder='Trạng thái đơn hàng'
							allowClear
							style={{ width: 180 }}
							onChange={(value) => {
								setOrderStatus(value);
								applyOrderFilters({ status: value });
							}}
						>
							<Select.Option value='Chờ xử lý'>Chờ xử lý</Select.Option>
							<Select.Option value='Đang giao'>Đang giao</Select.Option>
							<Select.Option value='Hoàn thành'>Hoàn thành</Select.Option>
							<Select.Option value='Đã hủy'>Đã hủy</Select.Option>
						</Select>

						<DatePicker.RangePicker
							onChange={(dates) => {
								setOrderDateRange(dates || []);
								applyOrderFilters({ dateRange: dates || [] });
							}}
						/>
						<Button type='primary' onClick={openCreateOrderModal}>
							Tạo đơn hàng
						</Button>
					</Space>

					<Table dataSource={orders} columns={columnsOrders} rowKey='id' />
					<Modal title='Chi tiết đơn hàng' visible={open} onCancel={closeDetail} footer={null} width={600}>
						{selectedOrder && (
							<>
								<p>
									<b>Mã đơn:</b> {selectedOrder.id}
								</p>
								<p>
									<b>Khách hàng:</b> {selectedOrder.customerName}
								</p>
								<p>
									<b>Trạng thái:</b> {selectedOrder.status}
								</p>

								<h4>Danh sách sản phẩm</h4>
								{selectedOrder.products.map((item) => (
									<p key={item.productId}>
										{item.productName} × {item.quantity} ({item.price.toLocaleString()} ₫)
									</p>
								))}

								<h4>Tổng tiền: {selectedOrder.totalAmount.toLocaleString()} ₫</h4>
							</>
						)}
					</Modal>
				</TabPane>
			</Tabs>
			<Modal
				title='Tạo đơn hàng mới'
				visible={isOrderModalOpen}
				onCancel={() => setIsOrderModalOpen(false)}
				onOk={() => orderForm.submit()}
				width={700}
			>
				<Form form={orderForm} layout='vertical' onFinish={handleCreateOrder}>
					<Form.Item
						label='Tên khách hàng'
						name='customerName'
						rules={[{ required: true, message: 'Bắt buộc nhập tên khách hàng' }]}
					>
						<Input />
					</Form.Item>

					<Form.Item
						label='Số điện thoại'
						name='phone'
						rules={[
							{ required: true, message: 'Bắt buộc nhập số điện thoại' },
							{ pattern: /^\d{10,11}$/, message: 'SĐT phải 10–11 số' },
						]}
					>
						<Input />
					</Form.Item>

					<Form.Item label='Địa chỉ' name='address' rules={[{ required: true, message: 'Bắt buộc nhập địa chỉ' }]}>
						<Input.TextArea />
					</Form.Item>

					<Form.List
						name='items'
						rules={[
							{
								validator: async (_, items) => {
									if (!items || items.length === 0) {
										return Promise.reject(new Error('Chọn ít nhất 1 sản phẩm'));
									}
								},
							},
						]}
					>
						{(fields, { add, remove }) => (
							<>
								{fields.map(({ key, name }) => (
									<Space key={key} align='baseline'>
										<Form.Item name={[name, 'productId']} rules={[{ required: true }]}>
											<Select
												placeholder='Chọn sản phẩm'
												style={{ width: 250 }}
												onChange={(value) => {
													const product = originProducts.find((p) => p.id === value);
													setSelectedProducts((prev) => [...prev, product]);
												}}
											>
												{originProducts.map((p) => (
													<Select.Option key={p.id} value={p.id}>
														{p.name} (Tồn: {p.quantity})
													</Select.Option>
												))}
											</Select>
										</Form.Item>

										<Form.Item name={[name, 'quantity']} rules={[{ required: true, message: 'Nhập số lượng' }]}>
											<InputNumber min={1} />
										</Form.Item>

										<Button danger onClick={() => remove(name)}>
											Xóa
										</Button>
									</Space>
								))}

								<Button type='dashed' onClick={() => add()} block>
									+ Thêm sản phẩm
								</Button>
							</>
						)}
					</Form.List>
				</Form>
			</Modal>

			<Modal title='Basic Modal' visible={isModalOpen} onCancel={handleCancel} onOk={() => form.submit()}>
				<Form
					form={form}
					name='basic'
					labelCol={{ span: 8 }}
					wrapperCol={{ span: 16 }}
					style={{ maxWidth: 600 }}
					onFinish={onFinish}
					onFinishFailed={onFinishFailed}
					autoComplete='off'
				>
					<Form.Item<ProductFormType>
						label='Tên Sản phẩm'
						name='name'
						rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm!' }]}
					>
						<Input />
					</Form.Item>

					<Form.Item<ProductFormType>
						label='Danh mục'
						name='category'
						rules={[{ required: true, message: 'Vui lòng nhập danh mục!' }]}
					>
						<Input></Input>
					</Form.Item>
					<Form.Item<ProductFormType>
						label='Giá'
						name='price'
						rules={[{ required: true, message: 'Vui lòng nhập giá!' }]}
					>
						<InputNumber />
					</Form.Item>
					<Form.Item<ProductFormType>
						label='Số lượng tồn kho'
						name='quantity'
						rules={[{ required: true, message: 'Vui lòng nhập số lượng tồn kho!' }]}
					>
						<InputNumber />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};
export default ProductFormManager;
