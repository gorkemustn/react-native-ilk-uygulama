
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  Image,
  ImageBackground,
  Pressable,
} from 'react-native';

function App() {
  const [isim, setIsim] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [begeni, setBegeni] = useState(0);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('./assets/arkaplan.png')}
        style={styles.ust}>
        <Text style={styles.baslik}>Hoş Geldin!</Text>
      </ImageBackground>

      <Image source={require('./assets/logo.png')} style={styles.logo} />

      <Text style={styles.yazi}>Adını yaz ve butona bas</Text>

      <TextInput
        style={styles.input}
        placeholder="Adın..."
        value={isim}
        onChangeText={setIsim}
      />

      <Button title="Selam Ver" onPress={() => setMesaj('Merhaba ' + isim + '!')} />

      <Text style={styles.mesaj}>{mesaj}</Text>

      <Pressable
        onPress={() => setBegeni(begeni + 1)}
        style={({ pressed }) => [
          styles.begeniButon,
          { backgroundColor: pressed ? '#c0392b' : '#e74c3c' },
        ]}>
        <Text style={styles.begeniYazi}>❤️ Beğen ({begeni})</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  ust: {
    width: '100%',
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  baslik: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
  },
  logo: {
    width: 100,
    height: 100,
    marginTop: 20,
  },
  yazi: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 10,
    marginVertical: 15,
  },
  mesaj: {
    fontSize: 20,
    color: 'green',
    marginVertical: 15,
  },
  begeniButon: {
    padding: 15,
    borderRadius: 10,
  },
  begeniYazi: {
    color: 'white',
    fontSize: 16,
  },
});

export default App;
