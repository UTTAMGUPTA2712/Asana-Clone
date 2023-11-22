'use client';

import IsAuthenticated from '@/components/IsAuthenticated/IsAuthenticated';
import React from 'react';

function page () {
	return (
		<div>page</div>
	);
}
export default IsAuthenticated(page);