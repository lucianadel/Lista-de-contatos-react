import React, { useState, useEffect } from "react";
import { adicionar, editar, Contato } from "../redux/contatosSlice";
import { useAppDispatch } from "../redux/hooks";
import styled from "styled-components";
import { v4 as uuidv4 } from "uuid";

type Props = {
  contatoEdit?: Contato | null;
  onClose?: () => void;
};

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 5px 10px;
  background: blue;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background: darkblue;
  }
`;

const ContatoForm: React.FC<Props> = ({ contatoEdit, onClose }) => {
  const dispatch = useAppDispatch();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    if (contatoEdit) {
      setNome(contatoEdit.nome);
      setEmail(contatoEdit.email);
      setTelefone(contatoEdit.telefone);
    }
  }, [contatoEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const contato: Contato = {
      id: contatoEdit?.id || uuidv4(),
      nome,
      email,
      telefone,
    };

    if (contatoEdit) {
      dispatch(editar(contato));
      onClose && onClose();
    } else {
      dispatch(adicionar(contato));
      setNome("");
      setEmail("");
      setTelefone("");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        placeholder="Nome completo"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />
      <Input
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
        required
      />
      <Button type="submit">{contatoEdit ? "Salvar" : "Adicionar"}</Button>
    </Form>
  );
};

export default ContatoForm;
