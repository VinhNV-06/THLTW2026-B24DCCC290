import React, { useState } from 'react';
import { Button, Card, Table, Tag, Space, Typography, message } from 'antd';
import { TrophyOutlined, HistoryOutlined } from '@ant-design/icons';
import type { Choice, GameHistory } from './game';

const { Title, Text } = Typography;

const RockPaperScissors: React.FC = () => {
	const [history, setHistory] = useState<GameHistory[]>([]);
	const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

	const playGame = (userChoice: Choice) => {
		const computerChoice = choices[Math.floor(Math.random() * choices.length)];
		let result: GameHistory['result'];

		if (userChoice === computerChoice) {
			result = 'Hòa';
		} else if (
			(userChoice === 'Kéo' && computerChoice === 'Bao') ||
			(userChoice === 'Búa' && computerChoice === 'Kéo') ||
			(userChoice === 'Bao' && computerChoice === 'Búa')
		) {
			result = 'Thắng';
			message.success('Chúc mừng! Bạn đã thắng.');
		} else {
			result = 'Thua';
			message.error('Rất tiếc! Máy đã thắng.');
		}

		const newEntry: GameHistory = {
			key: Date.now(),
			userChoice,
			computerChoice,
			result,
			time: new Date().toLocaleTimeString(),
		};

		setHistory([newEntry, ...history]);
	};

	const columns = [
		{ title: 'Thời gian', dataIndex: 'time', key: 'time' },
		{ title: 'Bạn chọn', dataIndex: 'userChoice', key: 'userChoice', render: (text: string) => <b>{text}</b> },
		{ title: 'Máy chọn', dataIndex: 'computerChoice', key: 'computerChoice' },
		{
			title: 'Kết quả',
			dataIndex: 'result',
			key: 'result',
			render: (result: string) => (
				<Tag color={result === 'Thắng' ? 'green' : result === 'Thua' ? 'red' : 'gold'}>{result.toUpperCase()}</Tag>
			),
		},
	];

	return (
		<div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
			<Card
				title={
					<Title level={3}>
						<TrophyOutlined /> Trò chơi Oẳn Tù Tì
					</Title>
				}
				bordered={false}
			>
				<Space direction='vertical' align='center' style={{ width: '100%', marginBottom: '30px' }}>
					<Text type='secondary'>Mời bạn chọn một quân bài:</Text>
					<Space size='large'>
						{choices.map((choice) => (
							<Button key={choice} type='primary' size='large' shape='round' onClick={() => playGame(choice)}>
								{choice}
							</Button>
						))}
					</Space>
				</Space>

				<Title level={4}>
					<HistoryOutlined /> Lịch sử ván đấu
				</Title>
				<Table dataSource={history} columns={columns} pagination={{ pageSize: 5 }} />
			</Card>
		</div>
	);
};

export default RockPaperScissors;
