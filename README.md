<div align="center">


  <img src="https://ik.imagekit.io/f9incgeso/file_0000000081e8720eb73da62d619d02ac.png?updatedAt=1764697311643" alt="PharmaVip Logo" width="180" />


  # PharmaVip


  ### Sua farmácia online de confiança

</div>

---

## 🚀 Sobre o Projeto

PharmaVip é um e-commerce de farmácia desenvolvido como trabalho final do **Bloco 03** do Bootcamp Full Stack (Java + React) da Generation Brasil.  
O projeto implementa o **frontend completo** em React + Vite + TailwindCSS, consumindo uma API REST para gerenciar **Categorias** e **Produtos**, além de oferecer um **carrinho de compras** funcional.

O objetivo é criar uma interface limpa, responsiva e funcional, com boa experiência para o usuário.

---

## ✅ Funcionalidades

- 🏷️ CRUD de **Categorias**  
  - Listar categorias  
  - Cadastrar nova categoria  
  - Editar categoria existente  
  - Deletar categoria  

- 💊 CRUD de **Produtos**  
  - Listar produtos  
  - Cadastrar novo produto (nome, preço, foto, categoria)  
  - Editar produto  
  - Deletar produto  

- 🛒 **Carrinho de Compras**  
  - Adicionar produtos ao carrinho  
  - Exibir itens no carrinho  
  - Remover itens individuais do carrinho  
  - Limpar carrinho  
  - Exibição da quantidade de itens no ícone do carrinho  
  - Total acumulado dos itens  

- ✅ Layout responsivo com estética profissional (cores verdes, tipografia clara, sombras, hover, etc.)  
- 🧰 Integração com API backend (via Axios)  

---

## 🛠️ Tecnologias Utilizadas

| Categoria | Tecnologia |
|-----------|------------|
| Frontend  | React + Vite + TypeScript |
| Estilização | TailwindCSS |
| Roteamento | React Router DOM |
| Consumo de API | Axios |
| Ícones | Phosphor Icons |
| Armazenamento local | LocalStorage (carrinho) |

---

## 📂 Estrutura do Projeto (Frontend)

```
scr/
├─ components/
│ ├─ navbar/
│ ├─ footer/
│ ├─ categorias/
│ ├─ produtos/
│ └─ carrinho/
├─ pages/
│ └─ home/
├─ models/
├─ services/
└─ App.tsx
```

---

## 🚀 Como Rodar Localmente

### 1. Clone o repositório  
```bash
git clone https://github.com/Rayssa-Ferraz/projeto_final_bloco_03.git
```

### 2. Acesse a pasta do projeto
```bash
cd projeto_final_bloco_03
```

### 3. Instale as dependências
```bash
npm install
```

### 4. Inicie a aplicação
```bash
npm run dev
```

A aplicação estará acessível em http://localhost:5173 (ou a porta informada pelo Vite).

## Autora

 [*Rayssa-Ferraz*](https://github.com/Rayssa-Ferraz)