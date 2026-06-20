import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import api from '../Services/Api';

export default function CriarNoticia({ navigation, route }) {
  const usuario = route?.params?.usuario;

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('Tecnologia');
  const [descricao, setDescricao] = useState('');
  const [link, setLink] = useState('');
  const [imagem, setImagem] = useState('');

  const categorias = [
    'Tecnologia',
    'Jogos',
    'Filmes',
    'Música',
    'Esportes',
    'Entretenimento',
    'Política',
    'Economia',
    'Segurança Digital',
    'Inteligência Artificial',
    'Automóveis',
    'Mundo',
  ];

  async function publicarNoticia() {
    if (!titulo.trim() || !descricao.trim()) {
      alert('Preencha todos os campos obrigatórios');
      return;
    }

    const hoje = new Date();

    const data =
      hoje.getDate().toString().padStart(2, '0') +
      '/' +
      (hoje.getMonth() + 1).toString().padStart(2, '0') +
      '/' +
      hoje.getFullYear();

    try {
      await api.post('/noticias', {
        titulo: titulo.trim(),
        categoria,
        descricao: descricao.trim(),
        fonte: usuario?.usuario || 'Usuário',
        autor: usuario?.usuario || 'Usuário',
        data,
        link: link.trim(),
        imagem: imagem.trim(),

        curtidas: 0,
        comentarios: [],
      });

      alert('Notícia publicada com sucesso!');

      setTitulo('');
      setDescricao('');
      setLink('');
      setImagem('');

      navigation.goBack();
    } catch (erro) {
      console.log(erro);
      alert('Erro ao publicar notícia');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Nova Notícia</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text style={styles.label}>Categoria</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasContainer}>
        {categorias.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.categoriaBotao,
              categoria === item && styles.categoriaSelecionada,
            ]}
            onPress={() => setCategoria(item)}>
            <Text
              style={[
                styles.textoCategoria,
                categoria === item && styles.textoCategoriaSelecionada,
              ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TextInput
        style={styles.inputDescricao}
        placeholder="Descrição da notícia"
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />

      <TextInput
        style={styles.input}
        placeholder="Link da notícia"
        value={link}
        onChangeText={setLink}
      />

      <TextInput
        style={styles.input}
        placeholder="URL da imagem"
        value={imagem}
        onChangeText={setImagem}
      />

      {imagem.length > 10 && (
        <Image source={{ uri: imagem }} style={styles.preview} />
      )}

      <TouchableOpacity style={styles.botao} onPress={publicarNoticia}>
        <Text style={styles.textoBotao}>Publicar Notícia</Text>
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
    textAlign: 'center',
    marginBottom: 20,
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 10,
  },

  categoriasContainer: {
    marginBottom: 15,
  },

  categoriaBotao: {
    borderWidth: 1,
    borderColor: '#0066FF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
  },

  categoriaSelecionada: {
    backgroundColor: '#0066FF',
  },

  textoCategoria: {
    color: '#0066FF',
  },

  textoCategoriaSelecionada: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  inputDescricao: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    minHeight: 120,
    marginBottom: 15,
    textAlignVertical: 'top',
  },

  preview: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },

  botao: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
