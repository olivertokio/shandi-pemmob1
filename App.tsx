import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  Alert,
  Text,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Alert.alert(
      'Login Berhasil',
      `Selamat datang ${nama}`
    );
  };

  return (
    <View style={styles.container}>

      <View style={styles.logoBox}>
        <Ionicons
          name="cube-outline"
          size={34}
          color="#fff"
        />
      </View>

      <Text style={styles.welcome}>
        Welcome Back 
      </Text>

      <Text style={styles.subtitle}>
        Login untuk melanjutkan aplikasi
      </Text>

      <Card>

        <CustomInput
          label="Nama"
          placeholder="Masukkan nama"
          value={nama}
          onChangeText={setNama}
          icon="person-outline"
        />

        <CustomInput
          label="Password"
          placeholder="Masukkan password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon="lock-closed-outline"
        />

        <TouchableOpacity style={styles.forgotContainer}>
          <Text style={styles.forgotText}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <CustomButton
          title="Login"
          onPress={handleLogin}
        />

        <CustomButton
          title="Register"
          variant="secondary"
          onPress={() =>
            Alert.alert('Menu Register')
          }
        />

        <CustomButton
          title="Delete"
          variant="danger"
          onPress={() =>
            Alert.alert('Data Dihapus')
          }
        />

      </Card>

      <Text style={styles.footer}>
        React Native Login UI
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3f8',
    justifyContent: 'center',
    padding: 24,
  },

  logoBox: {
    width: 72,
    height: 72,
    backgroundColor: '#2563eb',

    borderRadius: 18,

    alignItems: 'center',
    justifyContent: 'center',

    alignSelf: 'center',

    marginBottom: 24,

    shadowColor: '#2563eb',
    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.3,
    shadowRadius: 8,

    elevation: 8,
  },

  welcome: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    color: '#0f172a',
    marginBottom: 6,
  },

  subtitle: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 14,
    marginBottom: 26,
  },

  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 18,
  },

  forgotText: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '600',
  },

  footer: {
    textAlign: 'center',
    marginTop: 18,
    color: '#94a3b8',
    fontSize: 13,
  },
});