import React from 'react';
import { CardProduto } from './components/CardProduto/CardProduto';
import styled, { createGlobalStyle } from 'styled-components';

// Estilo Global reset e tema dark
const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    background-color: #0f0f1a;
    color: #f4f4f9;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
  }
`;

const AppContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 20px;
`;

const HeaderTitle = styled.h1`
  font-size: 2rem;
  background: linear-gradient(45deg, #00f2fe, #4facfe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 20px;
`;

function App() {
  // Dados estáticos para preenchimento
  const produtoDemo = {
    nome: 'Bonsai Cyberpunk Neon',
    preco: 249.90,
    categoria: 'Terrário Digital',
    imagem: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80'
  };

  return (
    <>
      <GlobalStyle />
      <AppContainer>
        <HeaderTitle>CyberBonsai Store</HeaderTitle>

        <CardProduto
          nome={produtoDemo.nome}
          preco={produtoDemo.preco}
          categoria={produtoDemo.categoria}
          imagem={produtoDemo.imagem}
        />
      </AppContainer>
    </>
  );
}

export default App;