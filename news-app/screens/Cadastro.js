import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import api from '../Services/Api';

export default function Cadastro({ navigation }) {
  const [usuario, setUsuario] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function cadastrar() {
    if (!usuario.trim() || !telefone.trim() || !email.trim() || !senha.trim()) {
      alert('Preencha todos os campos!');
      return;
    }

    if (!email.includes('@')) {
      alert('Digite um e-mail válido');
      return;
    }

    if (senha.length < 4) {
      alert('A senha deve ter pelo menos 4 caracteres');
      return;
    }

    try {
      const resposta = await api.get('/usuarios');

      const usuarios = resposta.data || [];

      const emailExistente = usuarios.find(
        (item) => item.email?.toLowerCase() === email.toLowerCase()
      );

      if (emailExistente) {
        alert('Este e-mail já está cadastrado');
        return;
      }

      await api.post('/usuarios', {
        usuario: usuario.trim(),
        telefone: telefone.trim(),
        email: email.trim().toLowerCase(),
        senha,
      });

      alert('Cadastro realizado com sucesso!');

      setUsuario('');
      setTelefone('');
      setEmail('');
      setSenha('');

      navigation.navigate('Login');
    } catch (erro) {
      console.log(erro);

      alert('Erro ao cadastrar usuário');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome de usuário"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrar}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Já possui conta? Entrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#FFF',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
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
    fontSize: 16,
  },

  link: {
    marginTop: 20,
    textAlign: 'center',
    color: '#0066FF',
  },
});
