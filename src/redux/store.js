import { configureStore } from "@reduxjs/toolkit";
import authReducer from './Slices/authSlice';
import profileReducer from './Slices/profileSlice'
import taskReducer from './Slices/taskSlice'
import goalReducer from './Slices/goalSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        profile: profileReducer,
        task: taskReducer,
        goal: goalReducer,
    }
})