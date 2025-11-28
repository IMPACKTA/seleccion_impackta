import { configureStore } from "@reduxjs/toolkit";
import pokemonReducer from "./pokemonSlice";

const appStore = configureStore({
  reducer: {
    pokemon: pokemonReducer,
  },
  devTools: true,
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;

export default appStore;
