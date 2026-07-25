import React, { useState } from 'react';
import {
  CardContainer,
  CardImage,
  Badge,
  Title,
  Price,
  Button
} from './CardProduto.styles';

export const CardProduto = ({ nome, preco, imagem, categoria }) => {
  // Estado local para alternar o status do produto no carrinho
  const [adicionado, setAdicionado] = useState(false);

  const handleToggleCarrinho = () => {
    setAdicionado((prev) => !prev);
  };

  return (
    <CardContainer>
      <CardImage src={imagem} alt={nome} />
      <Badge>{categoria}</Badge>
      <Title>{nome}</Title>
      <Price>R$ {preco.toFixed(2)}</Price>

      {/* Passando a prop 'adicionado' para alterar dinamicamente a cor do Styled Component */}
      <Button adicionado={adicionado} onClick={handleToggleCarrinho}>
        {adicionado ? '✓ Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
      </Button>
    </CardContainer>
  );
};