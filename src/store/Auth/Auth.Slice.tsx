import { createSlice } from '@reduxjs/toolkit';
import { AppState } from '../store';
// import { AppState } from "./store";

const initialState = {
	userId: typeof window !== 'undefined' && window.localStorage.getItem('userId') || null,
};

export const authSlice = createSlice({
	name:'auth',
	initialState,
	reducers:{
		login:(state, action)=>{
			window.localStorage.setItem('userId', action.payload);
			state.userId = action.payload;
		},
		logout:(state)=>{
			window.localStorage.removeItem('userId');
			state.userId = null;
		}
	}
});

export const {login, logout} = authSlice.actions;
export const selectAuthState = (state: AppState) => state.auth.userId;

export default authSlice.reducer;
