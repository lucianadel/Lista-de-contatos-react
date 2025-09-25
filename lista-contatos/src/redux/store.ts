import { configureStore } from "@reduxjs/toolkit";
import contatosReducer from "./contatosSlice";

export const store = configureStore({
  reducer: {
    contatos: contatosReducer,
  },
});

// Tipos para usar no TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
