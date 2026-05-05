import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag, Typography, Badge } from 'antd';
import { getTasks, saveTasks } from './storage';
import { Task, TaskStatus } from './types';

const columns: { title: string; value: TaskStatus }[] = [
	{ title: 'Cần làm', value: 'TODO' },
	{ title: 'Đang làm', value: 'IN_PROGRESS' },
	{ title: 'Hoàn thành', value: 'DONE' },
];

const KanbanBoard: React.FC = () => {
	const [tasks, setTasks] = useState<Task[]>([]);

	useEffect(() => {
		setTasks(getTasks());
	}, []);

	const onDragEnd = (result: DropResult) => {
		const { destination, source, draggableId } = result;
		if (!destination) return;
		if (destination.droppableId === source.droppableId && destination.index === source.index) return;

		const updatedTasks = Array.from(tasks);
		const taskIndex = updatedTasks.findIndex((t) => t.id === draggableId);
		if (taskIndex !== -1) {
			updatedTasks[taskIndex].status = destination.droppableId as TaskStatus;
			setTasks(updatedTasks);
			saveTasks(updatedTasks);
		}
	};

	return (
		<div style={{ padding: '24px' }}>
			<Typography.Title level={2}>Kanban Board</Typography.Title>
			<DragDropContext onDragEnd={onDragEnd}>
				<div style={{ display: 'flex', gap: '16px', overflowX: 'auto' }}>
					{columns.map((col) => (
						<Droppable droppableId={col.value} key={col.value}>
							{(provided) => (
								<div
									{...provided.droppableProps}
									ref={provided.innerRef}
									style={{
										background: '#f5f5f5',
										padding: '12px',
										width: '300px',
										minHeight: '500px',
										borderRadius: '8px',
									}}
								>
									<Typography.Title level={4}>{col.title}</Typography.Title>
									{tasks
										.filter((t) => t.status === col.value)
										.map((task, index) => (
											<Draggable key={task.id} draggableId={task.id} index={index}>
												{(provided) => (
													<Card
														ref={provided.innerRef}
														{...provided.draggableProps}
														{...provided.dragHandleProps}
														size='small'
														style={{ marginBottom: '8px', ...provided.draggableProps.style }}
													>
														<div style={{ fontWeight: 'bold' }}>{task.name}</div>
														<div style={{ fontSize: '12px', margin: '4px 0' }}>Deadline: {task.deadline}</div>
														<Tag
															color={task.priority === 'HIGH' ? 'red' : task.priority === 'MEDIUM' ? 'orange' : 'blue'}
														>
															{task.priority}
														</Tag>
													</Card>
												)}
											</Draggable>
										))}
									{provided.placeholder}
								</div>
							)}
						</Droppable>
					))}
				</div>
			</DragDropContext>
		</div>
	);
};

export default KanbanBoard;
