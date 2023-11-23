import { configureStore } from '@reduxjs/toolkit';
import {authSlice} from './Auth';

export const store = configureStore({
	reducer : {
		[authSlice.name]:authSlice.reducer,
	}
});

export type AppDispatch = typeof store.dispatch
export type AppState = ReturnType<typeof store.getState>
