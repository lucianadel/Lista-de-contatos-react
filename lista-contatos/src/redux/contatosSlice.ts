import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Contato = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
};

type ContatosState = Contato[];

const initialState: ContatosState = [];

const contatosSlice = createSlice({
  name: "contatos",
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Contato>) => {
      state.push(action.payload);
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const index = state.findIndex(c => c.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    },
    remover: (state, action: PayloadAction<string>) => {
      return state.filter(c => c.id !== action.payload);
    },
  },
});

export const { adicionar, editar, remover } = contatosSlice.actions;
export default contatosSlice.reducer;
