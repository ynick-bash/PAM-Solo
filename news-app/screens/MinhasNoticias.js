import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  RefreshControl,
} from 'react-native';

import api from '../Services/Api';

export default function MinhasNoticias({ route, navigation }) {
  const usuario = route?.params?.usuario;

  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function buscarNoticias() {
    try {
      const resposta = await api.get('/noticias');

      const todasNoticias = Array.isArray(resposta.data)
        ? resposta.data
        : [];

      const minhasNoticias = todasNoticias.filter(
        (item) => item.autor === usuario?.usuario
      );

      setNoticias(minhasNoticias);
    } catch (erro) {
      console.log(erro);
      alert('Erro ao carregar suas notícias');
    } finally {
      setCarregando(false);
      setRefreshing(false);
    }
  }

  function atualizarNoticias() {
    setRefreshing(true);
    buscarNoticias();
  }

  useEffect(() => {
    buscarNoticias();
  }, []);

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0066FF" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Notícias</Text>

      <FlatList
        data={noticias}
        keyExtractor={(item, index) =>
          item?.id ? item.id.toString() : index.toString()
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={atualizarNoticias}
          />
        }
        ListEmptyComponent={
          <Text style={styles.semNoticias}>
            Você ainda não publicou notícias.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Noticia', {
                noticia: item,
              })
            }
          >
            {item.imagem && (
              <Image
                source={{ uri: item.imagem }}
                style={styles.imagem}
              />
            )}

            <Text style={styles.categoria}>
              {item.categoria}
            </Text>

            <Text style={styles.noticia}>
              {item.titulo}
            </Text>

            <Text style={styles.descricao}>
              {item.descricao}
            </Text>

            <Text style={styles.verMais}>
              Abrir notícia 
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  semNoticias: {
    textAlign: 'center',
    marginTop: 40,
    color: '#777',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  imagem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },

  categoria: {
    color: '#0066FF',
    fontWeight: 'bold',
  },

  noticia: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },

  descricao: {
    marginTop: 5,
    color: '#555',
  },

  verMais: {
    marginTop: 10,
    color: '#0066FF',
    fontWeight: 'bold',
  },
});