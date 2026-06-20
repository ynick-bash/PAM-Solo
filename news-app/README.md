# News App 

Aplicativo mobile desenvolvido em React Native com sistema de usuários, publicação de notícias, categorias, perfil de usuário e integração com API.


# Objetivo do Projeto

O objetivo deste projeto foi praticar o desenvolvimento mobile utilizando React Native, trabalhando conceitos fundamentais de:

Front-End Mobile

Navegação entre telas

Consumo de API REST

Manipulação de JSON

CRUD

Autenticação simples

Estados React

Organização de componentes

# MockAPI

https://6a3192147bc5e1c61265f568.mockapi.io/noticias

https://6a3192147bc5e1c61265f568.mockapi.io/usuarios

# Tecnologias Utilizadas

## React Native

Framework utilizado para criação da interface do aplicativo.

## React Navigation

Responsável pela navegação entre as telas.

Utilizado para:

Login

Cadastro

Home

Perfil

Editar Perfil

Categorias

Notícias

Criar Notícia

Minhas Notícias


## Axios

Biblioteca utilizada para comunicação com API.

Métodos utilizados:

GET

POST

PUT

Exemplos:

js

api.get('/usuarios')

api.post('/noticias')

api.put(`/usuarios/${id}`)


## MockAPI

Banco de dados online utilizado para armazenar:

### Usuários

json

{
  "id": "1",

  "usuario": "João",

  "telefone": "11999999999",

  "email": "joao@email.com",

  "senha": "1234"
}


### Notícias

json

{
  "id": "1",

  "titulo": "Nova IA Brasileira",

  "categoria": "Tecnologia",

  "descricao": "Descrição...",

  "autor": "João",

  "curtidas": 0,

  "comentarios": []
}


# Funcionalidades Desenvolvidas

## Sistema de Cadastro

Permite criar novos usuários.

Valida:

Nome

Telefone

Email

Senha


## Sistema de Login

Login por:

Usuário

Email

Validação feita através da API.


## Home

Lista todas as notícias cadastradas.

Possui:

Pesquisa

Atualização automática

Pull To Refresh


## Categorias

Filtro de notícias por categoria.

Categorias:

Tecnologia

Jogos

Filmes

Música

Esportes

Entretenimento

Política

Economia

Segurança Digital

Inteligência Artificial

Automóveis

Mundo

Ciência

Saúde

Educação


## Criar Notícia

Permite publicar notícias personalizadas.

Campos:

Título

Categoria

Descrição

Link

Imagem


## Perfil

Exibe:

Nome

Telefone

Email

Foto


## Editar Perfil

Permite atualizar:

Nome

Telefone

Email

Foto


## Minhas Notícias

Mostra apenas notícias criadas pelo usuário logado.

Filtro realizado através do campo:

js

autor === usuario.usuario


# Conceitos Aprendidos

## React

Aprendido:

Componentes

Props

State

Hooks

Renderização Condicional

Listas com map()

FlatList


## Hooks

### useState

Controle de estados:

js

const [titulo, setTitulo] = useState('');


### useEffect

Executar funções ao abrir a tela:

js

useEffect(() => {
 buscarNoticias();
}, []);


## JSON

Aprendido:

### Estrutura de Objetos

json
{
 "nome": "João"
}


### Arrays

json
[
 {
   "nome": "João"
 }
]


### Leitura

js

resposta.data


### Escrita

js

api.post(...)


## API REST

Métodos estudados:

### GET

Buscar dados

js

api.get('/usuarios')


### POST

Criar dados

js

api.post('/noticias')


### PUT

Atualizar dados

js

api.put(`/usuarios/${id}`)


## Navegação

Aprendido:

### Navigate

js

navigation.navigate('Perfil')


### Replace

js

navigation.replace('Home')

### Route Params

js

route.params.usuario


## Filtros

js

array.filter(...)


## Busca

js
array.find(...)

## Listagem

js

array.map(...)


## Atualização de Dados

js
setNoticias(...)


# Estrutura do Projeto

screens/

Login.js

Cadastro.js

Home.js

Perfil.js

EditarPerfil.js

Categorias.js

Noticias.js

NoticiasCategoria.js

CriarNoticias.js

MinhasNoticias.js

Services/
Api.js

App.js


# Próximas Melhorias Futuras

(Para terminar parte de criar as proprias noticias e curtidas) 

Sistema de Curtidas

Comentários

Notícias Mais Curtidas

Exclusão de Notícias

Recuperação de Senha

Upload Real de Imagens

Tema Escuro

Notificações

# Autor

Projeto desenvolvido por Nicollas Roger Rocha Mello durante seus estudos de React Native, APIs REST, JSON e desenvolvimento mobile.

Um agradecimento ao Professor Matheus Calixto :)
