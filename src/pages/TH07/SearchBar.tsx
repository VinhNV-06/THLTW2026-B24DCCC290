import React, { useEffect, useState } from 'react';
import { Input } from 'antd';
import { useDebounce } from './debounce';

interface Props {
	onSearch: (val: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
	const [text, setText] = useState('');
	const debouncedValue = useDebounce(text, 300);

	useEffect(() => {
		onSearch(debouncedValue);
	}, [debouncedValue]);

	return <Input.Search placeholder='Tìm kiếm bài viết...' onChange={(e) => setText(e.target.value)} enterButton />;
};

export default SearchBar;
