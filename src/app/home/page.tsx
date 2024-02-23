/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { Draggable } from '@/components/Draggable';
import IsAuthenticated from '@/components/IsAuthenticated/IsAuthenticated';
import Image from 'next/image';
import React, { useState } from 'react';

function page() {
	const [items, setItems] = useState([
		{ id: 1, component: <Image src={'/svg/MenuIcon.svg'} width={150} height={150} alt='' style={{ backgroundColor: "black" }} /> },
		{ id: 2, component: <Image src={'/svg/CreateIcon.svg'} width={150} height={150} alt='' /> },
		{ id: 3, component: <Image src={'/svg/SearchIcon.svg'} width={150} height={150} alt='' /> },
		{ id: 4, component: <Image src={'/svg/SearchIcon.svg'} width={150} height={150} alt='' /> },
		{ id: 5, component: <Image src={'/svg/SearchIcon.svg'} width={150} height={150} alt='' /> },
		{ id: 6, component: <Image src={'/svg/SearchIcon.svg'} width={150} height={150} alt='' /> },
	]);

	return (
		<div className="flex">
			<Draggable data={items} onDragEnd={setItems}>
				{items.map((item) => (
					<div className='' key={item.id}>
						{item.component}
					</div>
				))}
			</Draggable>
		</div>
	);
}

export default IsAuthenticated(page);
