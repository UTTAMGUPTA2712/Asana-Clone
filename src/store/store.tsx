import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {authSlice} from './Auth';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import { persistReducer } from 'redux-persist';

const persistConfig={
	key: 'asana',
	version: 1,
	whiteList: [authSlice.name],
	storage,
};
const combinedReducer = combineReducers({
	[authSlice.name]:authSlice.reducer,
});
const persistedReducer = persistReducer(persistConfig, combinedReducer);

export const store = configureStore({
	reducer : persistedReducer
});

export type AppDispatch = typeof store.dispatch
export type AppState = ReturnType<typeof store.getState>
