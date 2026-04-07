import { useState, useEffect } from 'react';
import { ItineraryItem } from './types';
import { INITIAL_ITINERARY } from './fakeData';
import { message } from 'antd';

export const useItinerary = () => {
	const [items, setItems] = useState<ItineraryItem[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const saved = localStorage.getItem('th06_itinerary');
		setItems(saved ? JSON.parse(saved) : INITIAL_ITINERARY);
		setLoading(false);
	}, []);

	const saveItems = (newItems: ItineraryItem[]) => {
		setItems(newItems);
		localStorage.setItem('th06_itinerary', JSON.stringify(newItems));
	};

	const addItem = (destinationId: string) => {
		const newItem: ItineraryItem = {
			id: Math.random().toString(36).substr(2, 9),
			day: 1,
			destinationId,
			order: items.length + 1,
		};
		saveItems([...items, newItem]);
		message.success('Added to itinerary!');
	};

	const removeItem = (id: string) => {
		saveItems(items.filter((item) => item.id !== id));
		message.info('Removed from itinerary');
	};

	const moveItem = (id: string, direction: 'up' | 'down') => {
		const index = items.findIndex((i) => i.id === id);
		if ((direction === 'up' && index === 0) || (direction === 'down' && index === items.length - 1)) return;

		const newItems = [...items];
		const targetIndex = direction === 'up' ? index - 1 : index + 1;
		[newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
		saveItems(newItems);
	};

	return { items, loading, addItem, removeItem, moveItem };
};
