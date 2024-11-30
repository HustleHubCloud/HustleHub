// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import projectReducer from './reducers/projectReducer';
import freelancerReducer from './reducers/freelancerReducer';

const store = configureStore({
    reducer: {
        project: projectReducer,
        freelancerprofile:freelancerReducer,
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
