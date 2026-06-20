import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import api from '../Services/Api';

export default function EditarPerfil({ route, navigation }) {
  const usuario = route?.params?.usuario;

  const [nome, setNome] = useState(usuario?.usuario || '');
  const [telefone, setTelefone] = useState(usuario?.telefone || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [foto, setFoto] = useState(usuario?.foto || '');

  async function salvar() {
    try {
      await api.put(`/usuarios/${usuario.id}`, {
        ...usuario,
        usuario: nome,
        telefone,
        email,
        foto,
      });

      alert('Perfil atualizado!');

      navigation.replace('Perfil', {
        usuario: {
          ...usuario,
          usuario: nome,
          telefone,
          email,
          foto,
        },
      });
    } catch (erro) {
      console.log(erro);
      alert('Erro ao atualizar perfil');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Editar Perfil</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="URL da Foto"
        value={foto}
        onChangeText={setFoto}
      />

      <TouchableOpacity style={styles.botao} onPress={salvar}>
        <Text style={styles.textoBotao}>Salvar Alterações</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#FFF',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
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
});
