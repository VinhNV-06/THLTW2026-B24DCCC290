import { useState } from 'react';
import { Card, InputNumber, Button, Typography, Space } from 'antd';

const { Title, Text } = Typography;

const GuessNumberGame = () => {
	const generateRandomNumber = () => {
		return Math.floor(Math.random() * 100) + 1;
	};

	const [randomNumber, setRandomNumber] = useState(generateRandomNumber());
	const [guess, setGuess] = useState(null);
	const [message, setMessage] = useState('');
	const [attempts, setAttempts] = useState(10);
	const [gameOver, setGameOver] = useState(false);

	const handleGuess = () => {
		if (guess === null) return;

		if (guess < randomNumber) {
			setMessage('Bạn đoán quá thấp!');
		} else if (guess > randomNumber) {
			setMessage('Bạn đoán quá cao!');
		} else {
			setMessage(' Chúc mừng! Bạn đã đoán đúng!');
			setGameOver(true);
			return;
		}

		const newAttempts = attempts - 1;
		setAttempts(newAttempts);

		if (newAttempts === 0) {
			setMessage(` Bạn đã hết lượt! Số đúng là ${randomNumber}`);
			setGameOver(true);
		}
	};

	const handleReset = () => {
		setRandomNumber(generateRandomNumber());
		setGuess(null);
		setMessage('');
		setAttempts(10);
		setGameOver(false);
	};

	return (
		<Card style={{ width: 400, margin: '50px auto', textAlign: 'center' }}>
			<Title level={3}> Game Đoán Số (1 - 100)</Title>

			<Text>Còn lại: {attempts} lượt</Text>

			<Space direction='vertical' style={{ width: '100%', marginTop: 20 }}>
				<InputNumber
					min={1}
					max={100}
					value={guess}
					onChange={(value) => setGuess(value)}
					style={{ width: '100%' }}
					disabled={gameOver}
				/>

				<Button type='primary' onClick={handleGuess} disabled={gameOver}>
					Đoán
				</Button>

				<Button onClick={handleReset}>Chơi lại</Button>

				<Text strong>{message}</Text>
			</Space>
		</Card>
	);
};

export default GuessNumberGame;
