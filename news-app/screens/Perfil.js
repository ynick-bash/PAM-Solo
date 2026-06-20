import React from 'react';
import {
View,
Text,
StyleSheet,
TouchableOpacity,
Image,
} from 'react-native';

export default function Perfil({ navigation, route }) {
const usuario = route?.params?.usuario || null;

function sair() {
navigation.replace('Login');
}

if (!usuario) {
return ( <View style={styles.container}> <Text style={styles.erro}>
Usuário não encontrado </Text> </View>
);
}

return ( <View style={styles.container}>


  {usuario.foto ? (
    <Image
      source={{ uri: usuario.foto }}
      style={styles.avatar}
    />
  ) : (
    <View style={styles.avatar}>
      <Text style={styles.avatarTexto}>
        {usuario.usuario?.charAt(0).toUpperCase()}
      </Text>
    </View>
  )}

  <Text style={styles.titulo}>
    Meu Perfil
  </Text>

  <View style={styles.card}>
    <Text style={styles.label}>
      Usuário
    </Text>

    <Text style={styles.info}>
      {usuario.usuario}
    </Text>

    <Text style={styles.label}>
      Telefone
    </Text>

    <Text style={styles.info}>
      {usuario.telefone || 'Não informado'}
    </Text>

    <Text style={styles.label}>
      E-mail
    </Text>

    <Text style={styles.info}>
      {usuario.email || 'Não informado'}
    </Text>
  </View>

  <TouchableOpacity
    style={styles.botaoEditar}
    onPress={() =>
      navigation.navigate('EditarPerfil', {
        usuario,
      })
    }>
    <Text style={styles.textoBotao}>
      Editar Perfil
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.botaoEditar}
    onPress={() =>
      navigation.navigate('MinhasNoticias', {
        usuario,
      })
    }>
    <Text style={styles.textoBotao}>
      Minhas Notícias
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.botaoSair}
    onPress={sair}>
    <Text style={styles.textoBotao}>
      Sair
    </Text>
  </TouchableOpacity>

</View>


);
}

const styles = StyleSheet.create({
container: {
flex: 1,
padding: 20,
backgroundColor: '#FFF',
},

erro: {
fontSize: 18,
textAlign: 'center',
},

avatar: {
width: 110,
height: 110,
borderRadius: 55,
backgroundColor: '#0066FF',
alignSelf: 'center',
justifyContent: 'center',
alignItems: 'center',
marginTop: 20,
},

avatarTexto: {
color: '#FFF',
fontSize: 42,
fontWeight: 'bold',
},

titulo: {
fontSize: 28,
fontWeight: 'bold',
textAlign: 'center',
marginVertical: 20,
},

card: {
backgroundColor: '#F5F5F5',
padding: 20,
borderRadius: 15,
},

label: {
fontSize: 14,
color: '#666',
marginTop: 10,
},

info: {
fontSize: 18,
fontWeight: '500',
},

botaoEditar: {
backgroundColor: '#0066FF',
padding: 15,
borderRadius: 10,
marginTop: 20,
alignItems: 'center',
},

botaoSair: {
backgroundColor: '#FF4444',
padding: 15,
borderRadius: 10,
marginTop: 10,
alignItems: 'center',
},

textoBotao: {
color: '#FFF',
fontWeight: 'bold',
fontSize: 16,
},
});
