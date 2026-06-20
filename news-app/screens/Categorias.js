import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function Categorias({ navigation }) {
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
  'Ciência',
  'Saúde',
  'Educação',
];

  function abrirCategoria(categoria) {
    navigation.navigate('NoticiasCategoria', {
      categoria,
    });
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Categorias</Text>

      <Text style={styles.subtitulo}>
        Escolha uma categoria para visualizar as notícias.
      </Text>

      {categorias.map((categoria) => (
        <TouchableOpacity
          key={categoria}
          style={styles.card}
          onPress={() => abrirCategoria(categoria)}>
          <Text style={styles.texto}>{categoria}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 15,
    color: '#666',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#F5F5F5',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
  },

  texto: {
    fontSize: 18,
    fontWeight: '600',
  },
});
