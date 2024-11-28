// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import projectReducer from './reducers/projectReducer';

const store = configureStore({
    reducer: {
        project: projectReducer,
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
