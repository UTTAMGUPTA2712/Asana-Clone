import { createSlice } from '@reduxjs/toolkit';
import { AppState } from '../store';
// import { AppState } from "./store";

const initialState = {
	userId: localStorage.getItem('userId') || null,
};

export const authSlice = createSlice({
	name:'auth',
	initialState,
	reducers:{
		login:(state, action)=>{
			state.userId = action.payload;
		},
		logout:()=>{
			return initialState;
		}
	}
});

export const {login, logout} = authSlice.actions;
export const selectAuthState = (state: AppState) => state.auth.userId;

export default authSlice.reducer;
