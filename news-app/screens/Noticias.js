import React, { useState } from 'react';
import {
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  View,
} from 'react-native';

import api from '../Services/Api';

export default function Noticias({ route }) {
  const noticia = route?.params?.noticia;

  const [curtidas, setCurtidas] = useState(noticia?.curtidas || 0);

  if (!noticia) {
    return (
      <View style={styles.erroContainer}>
        <Text style={styles.erroTexto}>Notícia não encontrada.</Text>
      </View>
    );
  }

  async function curtirNoticia() {
    try {
      const novasCurtidas = curtidas + 1;

      await api.put(`/noticias/${noticia.id}`, {
        ...noticia,
        curtidas: novasCurtidas,
      });

      setCurtidas(novasCurtidas);
    } catch (erro) {
      console.log(erro);

      Alert.alert('Erro', 'Não foi possível curtir a notícia.');
    }
  }

  async function abrirLink() {
    try {
      if (!noticia.link) {
        Alert.alert('Aviso', 'Link da notícia não disponível.');
        return;
      }

      const podeAbrir = await Linking.canOpenURL(noticia.link);

      if (podeAbrir) {
        await Linking.openURL(noticia.link);
      } else {
        Alert.alert('Erro', 'Não foi possível abrir o link.');
      }
    } catch (erro) {
      console.log(erro);

      Alert.alert('Erro', 'Falha ao abrir a notícia.');
    }
  }

  return (
    <ScrollView style={styles.container}>
      {noticia.imagem && (
        <Image
          source={{
            uri: noticia.imagem,
          }}
          style={styles.imagem}
        />
      )}

      <Text style={styles.categoria}>{noticia.categoria}</Text>

      <Text style={styles.titulo}>{noticia.titulo}</Text>

      <Text style={styles.info}>Fonte: {noticia.fonte || 'Não informada'}</Text>

      <Text style={styles.info}>Autor: {noticia.autor || 'Desconhecido'}</Text>

      <Text style={styles.info}>Publicado em: {noticia.data}</Text>

      <Text style={styles.descricao}>{noticia.descricao}</Text>

      <TouchableOpacity style={styles.botaoCurtir} onPress={curtirNoticia}>
        <Text style={styles.textoBotao}>👍 Curtir ({curtidas})</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={abrirLink}>
        <Text style={styles.textoBotao}>Ler notícia original</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  erroContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  erroTexto: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  imagem: {
    width: '100%',
    height: 250,
  },

  categoria: {
    color: '#0066FF',
    fontWeight: 'bold',
    fontSize: 16,
    margin: 15,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },

  info: {
    marginHorizontal: 15,
    marginTop: 5,
    color: '#666',
  },

  descricao: {
    fontSize: 16,
    margin: 15,
    lineHeight: 24,
    textAlign: 'justify',
  },

  botaoCurtir: {
    backgroundColor: '#FF9800',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  botao: {
    backgroundColor: '#0066FF',
    margin: 15,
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
