import { Destination, ItineraryItem, BudgetBreakdown } from './types';

export const calculateBudget = (itinerary: ItineraryItem[], destinations: Destination[]): BudgetBreakdown => {
	return itinerary.reduce(
		(acc, item) => {
			const dest = destinations.find((d) => d.id === item.destinationId);
			if (dest) {
				acc.food += dest.foodCost;
				acc.hotel += dest.hotelCost;
				acc.transport += dest.transportCost;
				acc.total += dest.foodCost + dest.hotelCost + dest.transportCost;
			}
			return acc;
		},
		{ food: 0, hotel: 0, transport: 0, total: 0 },
	);
};

export const formatCurrency = (amount: number): string => {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
	}).format(amount);
};
