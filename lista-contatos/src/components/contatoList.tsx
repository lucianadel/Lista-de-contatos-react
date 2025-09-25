import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import ContatoItem from "./contatoItem";

const ContatoList: React.FC = () => {
  const contatos = useSelector((state: RootState) => state.contatos);

  return (
    <div>
      {contatos.length === 0 ? <p>Nenhum contato</p> : contatos.map(c => <ContatoItem key={c.id} contato={c} />)}
    </div>
  );
};

export default ContatoList;
