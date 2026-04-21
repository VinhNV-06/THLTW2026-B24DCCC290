import { useState, useCallback } from 'react';
import { Tag } from './tag.type';
import { tagService } from './tag.service';

export default function useTagModel() {
	const [tags, setTags] = useState<Tag[]>(tagService.getTags());

	const refreshTags = useCallback(() => {
		setTags(tagService.getTags());
	}, []);

	return { tags, refreshTags };
}
