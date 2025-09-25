import React, { useState } from "react";
import ContatoForm from "./components/contatoForm";
import { useAppSelector, useAppDispatch } from "./redux/hooks";
import { remover, Contato } from "./redux/contatosSlice";
import styled from "styled-components";

const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const Titulo = styled.h1`
  text-align: center;
  color: #333;
`;

const Lista = styled.ul`
  list-style: none;
  padding: 0;
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  margin: 5px 0;
  background: #fff;
  border-radius: 6px;
  border: 1px solid #ddd;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const BotaoExcluir = styled.button`
  background: red;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;

  &:hover {
    background: darkred;
  }
`;

const BotaoEditar = styled.button`
  margin-right: 5px;
  padding: 5px 10px;
  cursor: pointer;
`;

const App: React.FC = () => {
  const contatos = useAppSelector((state) => state.contatos);
  const dispatch = useAppDispatch();
  const [contatoEdit, setContatoEdit] = useState<Contato | null>(null);

  return (
    <Container>
      <Titulo>📒 Agenda de Contatos</Titulo>

      {/* Formulário */}
      <ContatoForm contatoEdit={contatoEdit} onClose={() => setContatoEdit(null)} />

      {/* Lista */}
      <Lista>
        {contatos.map((c) => (
          <Item key={c.id}>
            <Info>
              <strong>{c.nome}</strong>
              <span>{c.email}</span>
              <span>{c.telefone}</span>
            </Info>
            <div>
              <BotaoEditar onClick={() => setContatoEdit(c)}>✏️ Editar</BotaoEditar>
              <BotaoExcluir onClick={() => dispatch(remover(c.id))}>🗑 Excluir</BotaoExcluir>
            </div>
          </Item>
        ))}
      </Lista>
    </Container>
  );
};

export default App;
