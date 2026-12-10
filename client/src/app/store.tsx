import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../features/auth/state/auth.slice";

const store = configureStore({
    reducer: {
        auth:authSlice
    }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
export default store;