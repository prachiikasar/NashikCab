import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';

export default function RegisterScreen({ navigation }: any) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    password_confirm: '',
    role: 'USER',
    vehicle_type: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleRegister = async () => {
    const { name, phone, password, password_confirm, role, vehicle_type } = formData;
    
    if (!name || !phone || !password || !password_confirm) {
      Alert.alert('Error', 'Please fill all mandatory fields');
      return;
    }

    if (password !== password_confirm) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (role === 'DRIVER' && !vehicle_type) {
      Alert.alert('Error', 'Please provide vehicle type');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.register(formData);
      login(response.user);
    } catch (error: any) {
      // Fallback if something goes wrong with the mock
      login({
        id: Math.floor(Math.random() * 1000),
        name: formData.name,
        phone: formData.phone,
        role: formData.role as any,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Join Nashik Cab</Text>
      <Text style={styles.subtitle}>Create your account</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={formData.name}
          onChangeText={(val) => setFormData({ ...formData, name: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={formData.phone}
          onChangeText={(val) => setFormData({ ...formData, phone: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={formData.password}
          onChangeText={(val) => setFormData({ ...formData, password: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry
          value={formData.password_confirm}
          onChangeText={(val) => setFormData({ ...formData, password_confirm: val })}
        />

        <Text style={styles.label}>Register as:</Text>
        <View style={styles.roleSelector}>
          <TouchableOpacity 
            style={[styles.roleBtn, formData.role === 'USER' && styles.roleBtnActive]}
            onPress={() => setFormData({ ...formData, role: 'USER' })}
          >
            <Text style={[styles.roleText, formData.role === 'USER' && styles.roleTextActive]}>User</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.roleBtn, formData.role === 'DRIVER' && styles.roleBtnActive]}
            onPress={() => setFormData({ ...formData, role: 'DRIVER' })}
          >
            <Text style={[styles.roleText, formData.role === 'DRIVER' && styles.roleTextActive]}>Driver</Text>
          </TouchableOpacity>
        </View>

        {formData.role === 'DRIVER' && (
          <TextInput
            style={styles.input}
            placeholder="Vehicle Type (e.g., sedan, SUV)"
            value={formData.vehicle_type}
            onChangeText={(val) => setFormData({ ...formData, vehicle_type: val })}
          />
        )}
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Register</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.linkButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  roleSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  roleBtn: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
  },
  roleBtnActive: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  roleText: {
    fontSize: 16,
    color: '#000',
  },
  roleTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#000',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#007AFF',
    fontSize: 16,
  },
});
