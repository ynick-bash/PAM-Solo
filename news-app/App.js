import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './screens/Login';
import Cadastro from './screens/Cadastro';
import Home from './screens/Home';
import Perfil from './screens/Perfil';
import EditarPerfil from './screens/EditarPerfil';
import Categorias from './screens/Categorias';
import Noticias from './screens/Noticias';
import NoticiasCategoria from './screens/NoticiasCategoria';
import CriarNoticia from './screens/CriarNoticias';
import MinhasNoticias from './screens/MinhasNoticias';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ title: 'Login' }}
        />

        <Stack.Screen
          name="Cadastro"
          component={Cadastro}
          options={{ title: 'Cadastro' }}
        />

        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: 'News App' }}
        />

        <Stack.Screen
          name="Perfil"
          component={Perfil}
          options={{ title: 'Meu Perfil' }}
        />

        <Stack.Screen
          name="EditarPerfil"
          component={EditarPerfil}
          options={{ title: 'Editar Perfil' }}
        />

        <Stack.Screen
          name="Categorias"
          component={Categorias}
          options={{ title: 'Categorias' }}
        />

        <Stack.Screen
          name="NoticiasCategoria"
          component={NoticiasCategoria}
          options={{ title: 'Notícias da Categoria' }}
        />

        <Stack.Screen
          name="CriarNoticia"
          component={CriarNoticia}
          options={{ title: 'Nova Notícia' }}
        />

        <Stack.Screen
          name="MinhasNoticias"
          component={MinhasNoticias}
          options={{ title: 'Minhas Notícias' }}
        />

        <Stack.Screen
          name="Noticia"
          component={Noticias}
          options={{ title: 'Notícia' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
