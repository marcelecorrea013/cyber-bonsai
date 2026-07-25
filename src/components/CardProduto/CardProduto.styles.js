import styled from 'styled-components';

// Container principal do Card
export const CardContainer = styled.div`
  background: #1e1e2f;
  border-radius: 16px;
  padding: 24px;
  width: 320px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  border: 1px solid #2a2a40;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.6);
  }
`;

// Imagem estilizada do produto
export const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 16px;
`;

// Badge de categoria
export const Badge = styled.span`
  align-self: flex-start;
  background-color: rgba(110, 86, 207, 0.2);
  color: #9d8ec7;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
`;

// Nome do Produto
export const Title = styled.h2`
  color: #ffffff;
  font-size: 1.4rem;
  margin: 0 0 8px 0;
  width: 100%;
  text-align: left;
`;

// Preço com destaque
export const Price = styled.p`
  color: #00f2fe;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 0 20px 0;
  width: 100%;
  text-align: left;
`;

// BOTÃO COM ESTILIZAÇÃO DINÂMICA VIA PROPS
// Atende ao requisito: verde (#198754) se verdadeiro, cinza (#6c757d) se falso
export const Button = styled.button`
  width: 100%;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: #ffffff;
  transition: background-color 0.3s ease, transform 0.1s ease;

  /* Aplicação dinâmica da cor do fundo com base na prop 'adicionado' */
  background-color: ${(props) => (props.adicionado ? '#198754' : '#6c757d')};

  &:hover {
    filter: brightness(1.1);
  }

  &:active {
    transform: scale(0.98);
  }
`;