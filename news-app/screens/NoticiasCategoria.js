import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import api from '../Services/Api';

export default function NoticiasCategoria({ route, navigation }) {
  const { categoria } = route.params;

  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function buscarNoticias() {
    try {
      const resposta = await api.get('/noticias');

      const todasNoticias = Array.isArray(resposta.data) ? resposta.data : [];

      const filtradas = todasNoticias.filter(
        (item) => item?.categoria?.toLowerCase() === categoria?.toLowerCase()
      );

      setNoticias(filtradas);
    } catch (erro) {
      console.log(erro);
      alert('Erro ao carregar notícias');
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

    const intervalo = setInterval(() => {
      buscarNoticias();
    }, 30000);

    return () => clearInterval(intervalo);
  }, []);

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0066FF" />
        <Text>Carregando notícias...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{categoria}</Text>

      <Text style={styles.totalNoticias}>
        {noticias.length} notícia(s) encontrada(s)
      </Text>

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
            Nenhuma notícia encontrada nesta categoria.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Noticia', {
                noticia: item,
              })
            }>
            {item?.imagem ? (
              <Image source={{ uri: item.imagem }} style={styles.imagem} />
            ) : null}

            <Text style={styles.categoria}>{item.categoria}</Text>

            <Text style={styles.noticia}>{item.titulo}</Text>

            <Text style={styles.descricao}>{item.descricao}</Text>

            <Text style={styles.verMais}>Ler notícia completa →</Text>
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
    marginBottom: 5,
  },

  totalNoticias: {
    color: '#666',
    marginBottom: 15,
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
    marginTop: 5,
    fontSize: 18,
    fontWeight: 'bold',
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
