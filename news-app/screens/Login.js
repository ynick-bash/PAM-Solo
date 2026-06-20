import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import api from '../Services/Api';

export default function Login({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  async function fazerLogin() {
    if (!usuario.trim() || !senha.trim()) {
      alert('Preencha todos os campos!');
      return;
    }

    try {
      const response = await api.get('/usuarios');

      const usuarios = response.data || [];

      const usuarioEncontrado = usuarios.find(
        (user) =>
          (user.email?.toLowerCase() === usuario.trim().toLowerCase() ||
            user.usuario?.toLowerCase() === usuario.trim().toLowerCase()) &&
          user.senha === senha
      );

      if (!usuarioEncontrado) {
        alert('Usuário ou senha incorretos');
        return;
      }

      alert('Login realizado com sucesso!');

      navigation.replace('Home', {
        usuario: usuarioEncontrado,
      });
    } catch (erro) {
      console.log(erro);
      alert('Erro ao conectar na API');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>News App</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário ou E-mail"
        autoCapitalize="none"
        value={usuario}
        onChangeText={setUsuario}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.botao} onPress={fazerLogin}>
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.link}>Não possui conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFF',
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  link: {
    marginTop: 20,
    textAlign: 'center',
    color: '#0066FF',
  },
});
