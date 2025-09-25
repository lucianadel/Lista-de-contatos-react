import React, { useState } from "react";
import { Contato, remover } from "../redux/contatosSlice";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import ContatoForm from "./contatoForm";

type Props = {
  contato: Contato;
};

const Item = styled.div`
  border: 1px solid gray;
  padding: 10px;
  margin-bottom: 5px;
  display: flex;
  justify-content: space-between;
`;

const ContatoItem: React.FC<Props> = ({ contato }) => {
  const dispatch = useDispatch();
  const [editando, setEditando] = useState(false);

  if (editando) {
    return <ContatoForm contatoEdit={contato} onClose={() => setEditando(false)} />;
  }

  return (
    <Item>
      <div>
        <strong>{contato.nome}</strong> <br />
        {contato.email} <br />
        {contato.telefone}
      </div>
      <div>
        <button onClick={() => setEditando(true)}>Editar</button>
        <button onClick={() => dispatch(remover(contato.id))}>Remover</button>
      </div>
    </Item>
  );
};

export default ContatoItem;
