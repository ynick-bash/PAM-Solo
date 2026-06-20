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
  TextInput,
} from 'react-native';

import api from '../Services/Api';

export default function Home({ navigation, route }) {
  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pesquisa, setPesquisa] = useState('');

  const usuario = route?.params?.usuario || null;

  async function buscarNoticias() {
    try {
      const resposta = await api.get('/noticias');

      setNoticias(Array.isArray(resposta.data) ? resposta.data : []);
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

  const noticiasFiltradas = noticias.filter((item) => {
    const textoPesquisa = pesquisa.toLowerCase();

    return (
      (item.titulo || '').toLowerCase().includes(textoPesquisa) ||
      (item.categoria || '').toLowerCase().includes(textoPesquisa) ||
      (item.descricao || '').toLowerCase().includes(textoPesquisa)
    );
  });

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
      <Text style={styles.titulo}>Notícias em Destaque</Text>

      {usuario && <Text style={styles.boasVindas}>Olá, {usuario.usuario}</Text>}

      <TextInput
        style={styles.input}
        placeholder="Pesquisar notícia ou categoria..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <FlatList
        data={noticiasFiltradas}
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
          <Text style={styles.semNoticias}>Nenhuma notícia encontrada.</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Noticia', {
                noticia: item,
              })
            }>
            {item.imagem && (
              <Image source={{ uri: item.imagem }} style={styles.imagem} />
            )}

            <Text style={styles.categoria}>
              {item.categoria || 'Sem categoria'}
            </Text>

            <Text style={styles.noticia}>
              {item.titulo || 'Título indisponível'}
            </Text>

            <Text style={styles.descricao}>
              {item.descricao || 'Descrição indisponível'}
            </Text>

            <Text style={styles.verMais}>Ler notícia completa →</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.botaoCriar}
        onPress={() =>
          navigation.navigate('CriarNoticia', {
            usuario,
          })
        }>
        <Text style={styles.textoCriar}>Criar Noticia</Text>
      </TouchableOpacity>

      <View style={styles.menu}>
        <TouchableOpacity
          style={styles.botaoMenu}
          onPress={() => navigation.navigate('Categorias')}>
          <Text style={styles.textoMenu}>Categorias</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoMenu}
          onPress={() => {
            if (!usuario) {
              navigation.navigate('Login');
              return;
            }

            navigation.navigate('Perfil', {
              usuario,
            });
          }}>
          <Text style={styles.textoMenu}>Perfil</Text>
        </TouchableOpacity>
      </View>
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

  boasVindas: {
    color: '#666',
    marginBottom: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  semNoticias: {
    textAlign: 'center',
    marginTop: 30,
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
    height: 200,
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
    color: '#555',
    marginTop: 5,
  },

  verMais: {
    marginTop: 10,
    color: '#0066FF',
    fontWeight: 'bold',
  },

  botaoCriar: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },

  textoCriar: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
  },

  botaoMenu: {
    backgroundColor: '#EEE',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  textoMenu: {
    fontWeight: 'bold',
  },
});
