"use client";
import { useAppDispatch } from '@/hooks';
import { login, logout } from '@/store/Auth';
import React from 'react';

const LoginPage = () => {
	const dispatch=useAppDispatch();
	return (
		<div>
			<button onClick={()=>dispatch(login('sdfsd'))}>login</button>
			<hr/>
			<button onClick={()=>dispatch(logout())}>logout</button>
		</div>
	);
};

export default LoginPage;