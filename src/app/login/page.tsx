import { login, logout, selectAuthState } from '@/store/Auth';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

const LoginPage = () => {
	const Auth =useSelector(selectAuthState);
	const dispatch=useDispatch();
	return (
		<div>
			{Auth}
			<button onClick={()=>dispatch(login('sdfsd'))}>login</button>
			<button onClick={()=>dispatch(logout())}>logout</button>
		</div>
	);
};

export default LoginPage;