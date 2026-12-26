import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CORES = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6C5CE7', '#00B894', '#E17055'];

export default function App() {
  const [livros, setLivros] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('livros').then(dados => {
      if (dados) setLivros(JSON.parse(dados));
      else setLivros([
        { id: '1', titulo: 'Dom Casmurro', autor: 'Machado de Assis', lido: false },
        { id: '2', titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', lido: true },
        { id: '3', titulo: 'Capitães da Areia', autor: 'Jorge Amado', lido: true },
      ]);
    });
  }, []);

  useEffect(() => {
    if (livros.length) AsyncStorage.setItem('livros', JSON.stringify(livros));
  }, [livros]);

  function adicionar() {
    if (!titulo.trim()) return;
    setLivros([...livros, { id: Date.now().toString(), titulo, autor, lido: false }]);
    setTitulo(''); setAutor('');
  }
  function alternar(id) { setLivros(livros.map(l => l.id === id ? { ...l, lido: !l.lido } : l)); }
  function apagar(id) { setLivros(livros.filter(l => l.id !== id)); }

  const filtrados = livros.filter(l =>
    l.titulo.toLowerCase().includes(busca.toLowerCase()) ||
    l.autor.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📚 Minha Biblioteca</Text>
      <Text style={styles.sub}>{livros.filter(l => l.lido).length} de {livros.length} lidos</Text>

      <TextInput style={styles.busca} placeholder="🔍 Buscar livro ou autor..." placeholderTextColor="#888" value={busca} onChangeText={setBusca} />
      <TextInput style={styles.input} placeholder="Nome do livro" placeholderTextColor="#888" value={titulo} onChangeText={setTitulo} />
      <TextInput style={styles.input} placeholder="Autor" placeholderTextColor="#888" value={autor} onChangeText={setAutor} />
      <TouchableOpacity style={styles.botao} onPress={adicionar}><Text style={styles.botaoTexto}>+ Adicionar livro</Text></TouchableOpacity>

      <FlatList data={filtrados} keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum livro encontrado 😕</Text>}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <View style={[styles.capa, { backgroundColor: CORES[index % CORES.length] }]}>
              <Text style={styles.capaLetra}>{item.titulo.charAt(0).toUpperCase()}</Text>
            </View>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => alternar(item.id)}>
              <Text style={[styles.livro, item.lido && styles.lido]}>{item.lido ? '✅ ' : ''}{item.titulo}</Text>
              <Text style={styles.autor}>{item.autor}</Text>
              <Text style={styles.status}>{item.lido ? 'Lido' : 'Quero ler'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => apagar(item.id)}><Text style={{ fontSize: 20 }}>🗑️</Text></TouchableOpacity>
          </View>
        )} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#121212' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  sub: { color: '#aaa', marginBottom: 20 },
  busca: { backgroundColor: '#1e1e1e', color: '#fff', padding: 14, borderRadius: 25, marginBottom: 14, fontSize: 16 },
  input: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, fontSize: 16 },
  botao: { backgroundColor: '#6C5CE7', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#1e1e1e', padding: 14, borderRadius: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  capa: { width: 52, height: 68, borderRadius: 6, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  capaLetra: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  livro: { fontSize: 17, fontWeight: '600', color: '#fff' },
  lido: { textDecorationLine: 'line-through', color: '#888' },
  autor: { color: '#aaa', marginTop: 2 },
  status: { color: '#6C5CE7', marginTop: 4, fontWeight: '600' },
  vazio: { color: '#aaa', textAlign: 'center', marginTop: 30 },
});