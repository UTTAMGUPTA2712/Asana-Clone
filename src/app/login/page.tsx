"use client";
import { useAppDispatch, useAppSelector } from '@/hooks';
import { login, logout,  } from '@/store/Auth';
import React from 'react';

const LoginPage = () => {
	const Auth = useAppSelector(state=>state.auth.userId);
	const dispatch=useAppDispatch();
	return (
		<div>
			{Auth?Auth:'no'}
			<hr/>
			<button onClick={()=>dispatch(login('sdfsd'))}>login</button>
			<hr/>
			<button onClick={()=>dispatch(logout())}>logout</button>
		</div>
	);
};

export default LoginPage;