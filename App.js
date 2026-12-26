import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [livros, setLivros] = useState([
    { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', lido: false },
    { id: '2', titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', lido: true },
  ]);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');

  function adicionar() {
    if (!titulo.trim()) return;
    setLivros([...livros, { id: Date.now().toString(), titulo, autor, lido: false }]);
    setTitulo('');
    setAutor('');
  }

  function alternar(id) {
    setLivros(livros.map(l => l.id === id ? { ...l, lido: !l.lido } : l));
  }

  function apagar(id) {
    setLivros(livros.filter(l => l.id !== id));
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>📚 Minha Biblioteca</Text>
      <Text style={styles.sub}>{livros.filter(l => l.lido).length} de {livros.length} lidos</Text>

      <TextInput style={styles.input} placeholder="Nome do livro" value={titulo} onChangeText={setTitulo} />
      <TextInput style={styles.input} placeholder="Autor" value={autor} onChangeText={setAutor} />
      <TouchableOpacity style={styles.botao} onPress={adicionar}>
        <Text style={styles.botaoTexto}>Adicionar livro</Text>
      </TouchableOpacity>

      <FlatList
        data={livros}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => alternar(item.id)}>
              <Text style={[styles.livro, item.lido && styles.lido]}>{item.lido ? '✅ ' : '📖 '}{item.titulo}</Text>
              <Text style={styles.autor}>{item.autor}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => apagar(item.id)}>
              <Text style={{ fontSize: 20 }}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 28, fontWeight: 'bold' },
  sub: { color: '#666', marginBottom: 20 },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, fontSize: 16 },
  botao: { backgroundColor: '#007AFF', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  livro: { fontSize: 17, fontWeight: '600' },
  lido: { textDecorationLine: 'line-through', color: '#888' },
  autor: { color: '#666', marginTop: 2 },
});