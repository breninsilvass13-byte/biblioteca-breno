import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const criarLivro = (id, gutenberg, titulo, autor, categoria, cor, emoji, sinopse) => ({
  id, titulo, autor, categoria, cor, emoji, sinopse,
  capitulo: 'Livro completo',
  capa: `https://www.gutenberg.org/cache/epub/${gutenberg}/pg${gutenberg}.cover.medium.jpg`,
  linkTexto: `https://www.gutenberg.org/files/${gutenberg}/${gutenberg}-0.txt`,
  paginas: ['Carregando...']
});

const livros = [
  criarLivro(1, 8492, 'O Rei de Amarelo', 'Robert W. Chambers', 'Terror', '#7D6608', '👑', 'Contos de terror sobre uma peça proibida que enlouquece quem lê até o fim.'),
  criarLivro(2, 11, 'Alice no País das Maravilhas', 'Lewis Carroll', 'Clássico', '#4A235A', '🐰', 'Alice segue um coelho branco e cai num mundo onde nada faz sentido.'),
  criarLivro(3, 84, 'Frankenstein', 'Mary Shelley', 'Terror', '#1E5631', '🧟', 'Um cientista cria uma criatura viva e depois abandona ela.'),
  criarLivro(4, 345, 'Drácula', 'Bram Stoker', 'Terror', '#641E16', '🧛', 'O conde Drácula sai da Transilvânia para espalhar medo em Londres.'),
  criarLivro(5, 1342, 'Orgulho e Preconceito', 'Jane Austen', 'Romance', '#7D3C5E', '💌', 'Elizabeth e o senhor Darcy se odeiam antes de se entenderem.'),
  criarLivro(6, 2701, 'Moby Dick', 'Herman Melville', 'Aventura', '#1A5276', '🐋', 'Um capitão obcecado caça a baleia branca que tirou a perna dele.'),
  criarLivro(7, 1661, 'As Aventuras de Sherlock Holmes', 'Arthur Conan Doyle', 'Mistério', '#4D5656', '🔍', 'Sherlock Holmes e Watson resolvem casos impossíveis em Londres.'),
  criarLivro(8, 174, 'O Retrato de Dorian Gray', 'Oscar Wilde', 'Clássico', '#6C3483', '🖼️', 'Um jovem continua bonito enquanto o retrato dele envelhece no lugar dele.'),
  criarLivro(11, 10007, 'Carmilla', 'Sheridan Le Fanu', 'Terror', '#512E5F', '🩸', 'Uma vampira misteriosa entra na vida de uma jovem isolada num castelo.'),
  criarLivro(12, 120, 'A Ilha do Tesouro', 'Robert Louis Stevenson', 'Aventura', '#7E5109', '🏴‍☠️', 'Um mapa, piratas e um tesouro enterrado numa ilha distante.'),
  criarLivro(13, 35, 'A Máquina do Tempo', 'H. G. Wells', 'Ficção', '#21618C', '⏳', 'Um inventor viaja milhares de anos pro futuro e encontra um mundo estranho.'),
  criarLivro(14, 36, 'A Guerra dos Mundos', 'H. G. Wells', 'Ficção', '#922B21', '👽', 'Marcianos invadem a Terra e a humanidade quase não tem chance.'),
  criarLivro(15, 1260, 'Jane Eyre', 'Charlotte Brontë', 'Romance', '#6E2C00', '🕯️', 'Uma órfã pobre vira governanta numa mansão cheia de segredos.'),
  criarLivro(16, 768, 'O Morro dos Ventos Uivantes', 'Emily Brontë', 'Romance', '#4D5656', '🌪️', 'Um amor obsessivo e vingativo numa casa isolada no meio do nada.'),
  criarLivro(17, 1400, 'Grandes Esperanças', 'Charles Dickens', 'Clássico', '#1E8449', '🎩', 'Um menino pobre recebe uma fortuna misteriosa e muda de vida.'),
  criarLivro(18, 74, 'As Aventuras de Tom Sawyer', 'Mark Twain', 'Aventura', '#B7950B', '🛶', 'Um menino arteiro vive aventuras às margens do rio Mississippi.'),
  criarLivro(19, 64317, 'O Grande Gatsby', 'F. Scott Fitzgerald', 'Clássico', '#7D6608', '🥂', 'Festas luxuosas, riqueza e um amor impossível nos anos 20.'),
  criarLivro(20, 219, 'Coração das Trevas', 'Joseph Conrad', 'Clássico', '#145A32', '🌿', 'Uma viagem de barco pelo rio Congo rumo a um homem misterioso.'),
  {
    id: 9, titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', categoria: 'Clássico', cor: '#1A5276', emoji: '⭐',
    sinopse: 'Um piloto no deserto encontra um príncipe de outro planeta.',
    capitulo: 'Capítulo I e II - O Desenho e o Encontro',
    paginas: [
      'Quando eu tinha seis anos, vi uma gravura magnífica num livro sobre a floresta virgem. Representava uma jiboia que engolia um animal.\n\nAs jiboias engolem a presa inteira, sem mastigar. Depois dormem durante os seis meses da digestão.',
      'Mostrei minha obra às pessoas grandes e perguntei se assustava.\n\nResponderam: por que um chapéu assustaria alguém?\n\nMeu desenho não era um chapéu. Era uma jiboia digerindo um elefante.',
      'Foi assim que abandonei, aos seis anos, uma magnífica carreira de pintor.\n\nEscolhi outra profissão e aprendi a pilotar aviões.',
      'Vivi sozinho, sem ninguém com quem falar de verdade, até que tive uma pane no deserto do Saara.\n\nEra uma questão de vida ou morte. Eu tinha água apenas por oito dias.',
      'Ao amanhecer, uma vozinha estranha me despertou:\n\n- Por favor, desenha-me um carneiro?\n\nPulei de pé e vi um homenzinho extraordinário me olhando com seriedade.',
    ]
  },
  {
    id: 10, titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J.K. Rowling', categoria: 'Fantasia', cor: '#641E16', emoji: '⚡',
    sinopse: 'Amostra do início. Harry descobre que é um bruxo e vai para Hogwarts.',
    capitulo: 'Capítulo I - Amostra',
    paginas: [
      'O senhor e a senhora Dursley, da Rua dos Alfeneiros, número quatro, orgulhavam-se de dizer que eram perfeitamente normais.',
      'Naquela manhã, coisas estranhas começaram a acontecer. Um gato lia um mapa na esquina. Pessoas de capa cochichavam. Corujas voavam de dia.',
      'Naquela noite, um bebê com uma cicatriz em forma de raio seria deixado na porta da casa número quatro.\n\nAqui termina a amostra deste livro no app.',
    ]
  },
];

const categorias = ['Todos', 'Terror', 'Clássico', 'Romance', 'Aventura', 'Mistério', 'Fantasia', 'Ficção'];
const cores = [
  { nome: 'Dourado', valor: '#C9A86A' }, { nome: 'Roxo', valor: '#9B7EDE' },
  { nome: 'Azul', valor: '#5DADE2' }, { nome: 'Verde', valor: '#58D68D' },
  { nome: 'Vermelho', valor: '#EC7063' }, { nome: 'Rosa', valor: '#F194C8' },
];
const fontes = [
  { nome: 'Livro', valor: 'Georgia' }, { nome: 'Clássica', valor: 'Times New Roman' },
  { nome: 'Moderna', valor: undefined }, { nome: 'Máquina', valor: 'Courier' },
];
const climas = [
  { nome: '😱 Quero medo', categoria: 'Terror', motivo: 'Você pediu medo, então separei um bem sombrio pra você.' },
  { nome: '✨ Quero magia', categoria: 'Fantasia', motivo: 'Você pediu magia, então esse é perfeito pra hoje.' },
  { nome: '💭 Quero pensar', categoria: 'Clássico', motivo: 'Você quer pensar, esse clássico vai te deixar refletindo.' },
  { nome: '❤️ Quero romance', categoria: 'Romance', motivo: 'Você pediu romance, preparei um clássico apaixonante.' },
  { nome: '🔍 Quero mistério', categoria: 'Mistério', motivo: 'Você quer mistério, esse caso vai te prender.' },
  { nome: '🚀 Quero ficção', categoria: 'Ficção', motivo: 'Você pediu ficção, preparei uma viagem pra outro mundo.' },
  { nome: '🎲 Surpreende-me', categoria: null, motivo: 'Você deixou eu escolher, então escolhi um que combina com você.' },
];

export default function App() {
  const [entrou, setEntrou] = useState(false);
  const [configurando, setConfigurando] = useState(false);
  const [personalizarAberto, setPersonalizarAberto] = useState(false);
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [cor, setCor] = useState('#58D68D');
  const [categoria, setCategoria] = useState('Todos');
  const [busca, setBusca] = useState('');
  const [selecionado, setSelecionado] = useState(null);
  const [favoritos, setFavoritos] = useState([]);
  const [progressos, setProgressos] = useState({});
  const [dadosCarregados, setDadosCarregados] = useState(false);
  const [lendo, setLendo] = useState(false);
  const [pagina, setPagina] = useState(0);
  const [fonte, setFonte] = useState(19);
  const [fonteTipo, setFonteTipo] = useState('Georgia');
  const [paginasLivro, setPaginasLivro] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [traduzindo, setTraduzindo] = useState(false);
  const [traducoes, setTraducoes] = useState({});
  const [mostrarTraducao, setMostrarTraducao] = useState(false);
  const [sugestao, setSugestao] = useState(null);

  useEffect(() => {
    const carregar = async () => {
      try {
        const salvo = await AsyncStorage.getItem('bibliotecaDoBreno');
        if (salvo) {
          const dados = JSON.parse(salvo);
          if (dados.nome) { setNome(dados.nome); setEntrou(true); }
          if (dados.sobrenome) setSobrenome(dados.sobrenome);
          if (dados.cor) setCor(dados.cor);
          if (dados.fonte) setFonte(dados.fonte);
          if (dados.fonteTipo !== undefined) setFonteTipo(dados.fonteTipo);
          if (dados.favoritos) setFavoritos(dados.favoritos);
          if (dados.progressos) setProgressos(dados.progressos);
        }
      } catch (e) {}
      setDadosCarregados(true);
    };
    carregar();
  }, []);

  useEffect(() => {
    if (!dadosCarregados) return;
    const salvar = async () => {
      try {
        await AsyncStorage.setItem('bibliotecaDoBreno', JSON.stringify({
          nome, sobrenome, cor, fonte, fonteTipo, favoritos, progressos
        }));
      } catch (e) {}
    };
    salvar();
  }, [nome, sobrenome, cor, fonte, fonteTipo, favoritos, progressos, dadosCarregados]);

  const filtrados = livros.filter(livro =>
    (categoria === 'Todos' || livro.categoria === categoria) &&
    livro.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  const pedirSugestao = (clima) => {
    let opcoes = clima.categoria ? livros.filter(l => l.categoria === clima.categoria) : livros;
    const favoritosLivros = livros.filter(l => favoritos.includes(l.id));
    if (!clima.categoria && favoritosLivros.length) {
      opcoes = livros.filter(l => l.categoria === favoritosLivros[0].categoria);
    }
    const escolhido = opcoes[Math.floor(Math.random() * opcoes.length)];
    setSugestao({ livro: escolhido, motivo: clima.motivo });
  };

  const quebrarEmEstrofes = (paragrafo) => {
    if (paragrafo.length <= 350) return [paragrafo];
    const frases = paragrafo.match(/[^.!?]+[.!?]+["”']?\s*|\S+/g) || [paragrafo];
    const estrofes = [];
    let atual = '';
    let contador = 0;
    for (const frase of frases) {
      atual += frase;
      contador++;
      if (contador >= 3) { estrofes.push(atual.trim()); atual = ''; contador = 0; }
    }
    if (atual.trim()) estrofes.push(atual.trim());
    return estrofes;
  };

  const dividirEmPaginas = (texto) => {
    const paragrafosOriginais = texto.split(/\n\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const paragrafos = [];
    for (const p of paragrafosOriginais) paragrafos.push(...quebrarEmEstrofes(p));
    const paginas = [];
    let atual = '';
    for (const paragrafo of paragrafos) {
      if ((atual + '\n\n' + paragrafo).length > 900 && atual) {
        paginas.push(atual.trim());
        atual = paragrafo;
      } else {
        atual = atual ? atual + '\n\n' + paragrafo : paragrafo;
      }
    }
    if (atual.trim()) paginas.push(atual.trim());
    return paginas;
  };

  const limparTextoLivro = (texto) => {
    let limpo = texto;
    const inicio = limpo.indexOf('*** START OF');
    if (inicio !== -1) {
      const fimDaLinha = limpo.indexOf('\n', inicio);
      limpo = limpo.slice(fimDaLinha + 1);
    }
    const fim = limpo.indexOf('*** END OF');
    if (fim !== -1) limpo = limpo.slice(0, fim);
    limpo = limpo
      .replace(/\[Illustration[^\]]*\]/gi, '')
      .replace(/\[_([^\]]*)_\]/g, '$1')
      .replace(/_([^_]+)_/g, '$1')
      .replace(/\[([^\]]*)\]/g, '$1')
      .replace(/\*\*\*/g, '')
      .replace(/^[A-Z][A-Z .,&'-]{8,}$/gm, (linha) => {
        return linha.charAt(0) + linha.slice(1).toLowerCase();
      });
    return limpo.trim();
  };

  const abrirLeitura = async (livro) => {
    setPagina(progressos[livro.id] || 0);
    setMostrarTraducao(false);
    setTraducoes({});
    setLendo(true);
    if (!livro.linkTexto) { setPaginasLivro(livro.paginas); return; }
    setCarregando(true);
    setPaginasLivro([]);
    try {
      const resposta = await fetch(livro.linkTexto);
      const texto = await resposta.text();
      setPaginasLivro(dividirEmPaginas(limparTextoLivro(texto)));
    } catch (e) {
      setPaginasLivro(['Não consegui carregar o livro completo. Verifica sua internet e tenta de novo.']);
    }
    setCarregando(false);
  };

  const limparCodigos = (texto) => {
    const mapa = {
      '%C3%A1': 'á', '%C3%A0': 'à', '%C3%A2': 'â', '%C3%A3': 'ã',
      '%C3%A9': 'é', '%C3%AA': 'ê', '%C3%AD': 'í',
      '%C3%B3': 'ó', '%C3%B4': 'ô', '%C3%B5': 'õ',
      '%C3%BA': 'ú', '%C3%A7': 'ç',
      '%C3%81': 'Á', '%C3%80': 'À', '%C3%82': 'Â', '%C3%83': 'Ã',
      '%C3%89': 'É', '%C3%8A': 'Ê', '%C3%8D': 'Í',
      '%C3%93': 'Ó', '%C3%94': 'Ô', '%C3%95': 'Õ',
      '%C3%9A': 'Ú', '%C3%87': 'Ç',
      '%E2%80%9C': '“', '%E2%80%9D': '”', '%E2%80%99': '’',
      '%E2%80%94': '-', '%E2%80%93': '-', '%E2%80%A6': '...',
      '%20': ' ', '%3B': ';', '%2C': ',', '%2E': '.', '%3A': ':',
      '%21': '!', '%3F': '?', '%22': '"', '%27': "'", '%28': '(', '%29': ')',
    };
    let limpo = texto;
    for (const codigo in mapa) {
      limpo = limpo.split(codigo).join(mapa[codigo]);
      limpo = limpo.split(codigo.toLowerCase()).join(mapa[codigo]);
    }
    limpo = limpo.replace(/%C3%[0-9A-Fa-f]{2}/g, (trecho) => {
      const tabela = {
        'A1': 'á', 'A0': 'à', 'A2': 'â', 'A3': 'ã', 'A9': 'é', 'AA': 'ê',
        'AD': 'í', 'B3': 'ó', 'B4': 'ô', 'B5': 'õ', 'BA': 'ú', 'A7': 'ç',
        '81': 'Á', '83': 'Ã', '89': 'É', '8D': 'Í', '93': 'Ó', '95': 'Õ',
        '9A': 'Ú', '87': 'Ç',
      };
      return tabela[trecho.slice(4).toUpperCase()] || '';
    });
    limpo = limpo.replace(/%[0-9A-Fa-f]{2}/g, '');
    return limpo;
  };

  const traduzirPedaco = async (pedaco) => {
    const ehFrances = /\b(les|des|pas|leur|plus|voila|folie|fous)\b/i.test(pedaco);
    const origem = ehFrances ? 'fr' : 'en';

    try {
      const urlGoogle = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' + origem + '&tl=pt-BR&dt=t&q=' + encodeURIComponent(pedaco);
      const resposta = await fetch(urlGoogle);
      const dados = await resposta.json();
      if (dados && dados[0]) {
        const resultado = dados[0].map(parte => parte[0]).join('');
        if (resultado) return limparCodigos(resultado);
      }
    } catch (e) {}

    try {
      const idioma = ehFrances ? 'fr|pt-BR' : 'en|pt-BR';
      const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(pedaco) + '&langpair=' + idioma;
      const resposta = await fetch(url);
      const dados = await resposta.json();
      let resultado = dados.responseData && dados.responseData.translatedText;
      if (resultado) resultado = limparCodigos(resultado);
      const bloqueado = !resultado ||
        resultado.includes('QUERY LENGTH') ||
        resultado.includes('LIMIT EXCEEDED') ||
        resultado.includes('MYMEMORY WARNING') ||
        resultado.includes('USED ALL AVAILABLE') ||
        resultado.includes('NEXT AVAILABLE IN');
      if (!bloqueado) return resultado;
    } catch (e) {}

    const servidoresLibre = [
      'https://translate.argosopentech.com/translate',
      'https://libretranslate.de/translate',
    ];
    for (const servidor of servidoresLibre) {
      try {
        const resposta = await fetch(servidor, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ q: pedaco, source: origem, target: 'pt', format: 'text' }),
        });
        const dados = await resposta.json();
        if (dados && dados.translatedText) return limparCodigos(dados.translatedText);
      } catch (e) {}
    }

    const servidoresLingva = [
      'https://lingva.ml',
      'https://translate.plausibility.cloud',
    ];
    for (const servidor of servidoresLingva) {
      try {
        const url = servidor + '/api/v1/' + origem + '/pt/' + encodeURIComponent(pedaco);
        const resposta = await fetch(url);
        const dados = await resposta.json();
        if (dados && dados.translation) return limparCodigos(dados.translation);
      } catch (e) {}
    }

    return null;
  };

  const traduzirPagina = async () => {
    if (traducoes[pagina]) { setMostrarTraducao(!mostrarTraducao); return; }
    setTraduzindo(true);
    try {
      const paragrafos = (paginasLivro[pagina] || '').split('\n\n');
      const paragrafosTraduzidos = [];
      for (const paragrafo of paragrafos) {
        const frases = paragrafo.match(/[^.!?]+[.!?]+|\S+/g) || [paragrafo];
        const partes = [];
        let atual = '';
        for (const frase of frases) {
          if ((atual + ' ' + frase).length > 180 && atual) {
            partes.push(atual.trim());
            atual = frase;
          } else { atual += ' ' + frase; }
        }
        if (atual.trim()) partes.push(atual.trim());
        let traduzido = '';
        for (const parte of partes) {
          for (let i = 0; i < parte.length; i += 180) {
            const pedacoTraduzido = await traduzirPedaco(parte.slice(i, i + 180));
            if (pedacoTraduzido === null) {
              setTraducoes({ ...traducoes, [pagina]: '🇧🇷 Todos os tradutores atingiram o limite por agora.\n\nEspera um pouquinho e tenta de novo, ou continua lendo no original tocando em Ver original.' });
              setMostrarTraducao(true);
              setTraduzindo(false);
              return;
            }
            traduzido += pedacoTraduzido + ' ';
          }
        }
        paragrafosTraduzidos.push(traduzido.trim());
      }
      setTraducoes({ ...traducoes, [pagina]: paragrafosTraduzidos.join('\n\n') });
      setMostrarTraducao(true);
    } catch (e) {
      setTraducoes({ ...traducoes, [pagina]: 'Não consegui traduzir agora. Espera um pouquinho e tenta de novo.' });
      setMostrarTraducao(true);
    }
    setTraduzindo(false);
  };

  const mudarPagina = (nova) => {
    setPagina(nova);
    setMostrarTraducao(false);
    if (selecionado) setProgressos({ ...progressos, [selecionado.id]: nova });
  };

  const BotaoConfig = () => (
    <TouchableOpacity style={styles.botaoConfig} onPress={() => setConfigurando(true)}>
      <Text style={styles.textoConfig}>⚙️</Text>
    </TouchableOpacity>
  );

  const Capa = ({ livro, grande }) => (
    <View style={[grande ? styles.capaGrande : styles.capa, { backgroundColor: livro.cor }]}>
      <Text style={grande ? styles.emojiGrande : styles.emoji}>{livro.emoji}</Text>
      {livro.capa && <Image source={{ uri: livro.capa }} style={styles.imagemCapa} resizeMode="cover" />}
      {!livro.capa && grande && (
        <>
          <Text style={[styles.tituloCapa, { fontFamily: fonteTipo }]}>{livro.titulo}</Text>
          <Text style={styles.autorCapa}>{livro.autor}</Text>
        </>
      )}
    </View>
  );

  const OpcoesPersonalizacao = () => (
    <View style={styles.caixaOpcoes}>
      <Text style={styles.rotuloPequeno}>Cor do app</Text>
      <View style={styles.linhaOpcoes}>
        {cores.map(c => (
          <TouchableOpacity key={c.valor} onPress={() => setCor(c.valor)}>
            <View style={[styles.bolinhaPequena, { backgroundColor: c.valor }, cor === c.valor && styles.bolinhaAtiva]} />
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.rotuloPequeno}>Fonte da letra</Text>
      <View style={styles.linhaOpcoes}>
        {fontes.map(f => (
          <TouchableOpacity key={f.nome} onPress={() => setFonteTipo(f.valor)} style={[styles.botaoFonte, fonteTipo === f.valor && { backgroundColor: cor }]}>
            <Text style={[styles.textoBotaoFonte, { fontFamily: f.valor }, fonteTipo === f.valor && styles.textoAtivo]}>{f.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.rotuloPequeno}>Tamanho da letra: {fonte}</Text>
      <View style={styles.linhaOpcoes}>
        <TouchableOpacity style={styles.botaoControle} onPress={() => setFonte(Math.max(15, fonte - 2))}><Text style={[styles.textoControle, { color: cor }]}>A-</Text></TouchableOpacity>
        <TouchableOpacity style={styles.botaoControle} onPress={() => setFonte(Math.min(27, fonte + 2))}><Text style={[styles.textoControle, { color: cor }]}>A+</Text></TouchableOpacity>
        <Text style={[styles.exemploFonte, { fontFamily: fonteTipo, fontSize: fonte }]}>Era uma vez...</Text>
      </View>
    </View>
  );

  if (!dadosCarregados) {
    return (
      <View style={[styles.fundo, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ fontSize: 60 }}>📚</Text>
        <Text style={{ color: '#F5EFE0', fontSize: 18, marginTop: 15 }}>Abrindo sua biblioteca...</Text>
      </View>
    );
  }

  if (configurando) {
    return (
      <View style={styles.fundo}>
        <ScrollView style={styles.tela} bounces={false} overScrollMode="never">
          <TouchableOpacity onPress={() => setConfigurando(false)}><Text style={[styles.voltar, { color: cor }]}>← Voltar</Text></TouchableOpacity>
          <Text style={styles.tituloConfig}>⚙️ Configurações</Text>
          <Text style={styles.subLogin}>Muda seu nome e a personalização</Text>
          <Text style={styles.rotulo}>Seu nome</Text>
          <TextInput style={styles.campo} placeholder="Ex: Breno" placeholderTextColor="#9A8B7A" value={nome} onChangeText={setNome} />
          <Text style={styles.rotulo}>Seu sobrenome</Text>
          <TextInput style={styles.campo} placeholder="Ex: Santos" placeholderTextColor="#9A8B7A" value={sobrenome} onChangeText={setSobrenome} />
          <OpcoesPersonalizacao />
          <TouchableOpacity style={[styles.botaoEntrar, { backgroundColor: cor }]} onPress={() => setConfigurando(false)}>
            <Text style={styles.textoEntrar}>Salvar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (!entrou) {
    return (
      <View style={styles.fundo}>
        <ScrollView style={styles.tela} bounces={false} overScrollMode="never">
          <Text style={styles.logoLogin}>📚</Text>
          <Text style={styles.tituloLogin}>Sua Biblioteca</Text>
          <Text style={styles.subLogin}>Personalize do seu jeito para entrar</Text>
          <Text style={styles.rotulo}>Seu nome</Text>
          <TextInput style={styles.campo} placeholder="Ex: Breno" placeholderTextColor="#9A8B7A" value={nome} onChangeText={setNome} />
          <Text style={styles.rotulo}>Seu sobrenome</Text>
          <TextInput style={styles.campo} placeholder="Ex: Santos" placeholderTextColor="#9A8B7A" value={sobrenome} onChangeText={setSobrenome} />
          <OpcoesPersonalizacao />
          <TouchableOpacity style={[styles.botaoEntrar, { backgroundColor: cor }]} onPress={() => nome.trim() && setEntrou(true)}>
            <Text style={styles.textoEntrar}>{nome.trim() ? `Entrar como ${nome}` : 'Digite seu nome para entrar'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (lendo && selecionado) {
    const total = paginasLivro.length;
    const textoAtual = carregando
      ? '📖 Carregando livro completo...\n\nEspera um pouquinho.'
      : traduzindo
        ? '🇧🇷 Traduzindo esta página com calma...\n\nPode demorar uns segundinhos.'
        : mostrarTraducao && traducoes[pagina] ? traducoes[pagina] : paginasLivro[pagina];
    return (
      <View style={styles.fundo}>
        <ScrollView style={styles.tela} bounces={false} overScrollMode="never">
          <View style={styles.topo}>
            <TouchableOpacity onPress={() => setLendo(false)}><Text style={[styles.voltar, { color: cor }]}>← Voltar</Text></TouchableOpacity>
            <BotaoConfig />
          </View>
          <Text style={[styles.capitulo, { fontFamily: fonteTipo }]}>{selecionado.capitulo}</Text>
          <Text style={styles.autorPagina}>{selecionado.titulo} - {selecionado.autor}</Text>
          <View style={styles.linha} />
          <View style={styles.controles}>
            <TouchableOpacity style={styles.botaoControle} onPress={() => setFonte(Math.max(15, fonte - 2))}><Text style={[styles.textoControle, { color: cor }]}>A-</Text></TouchableOpacity>
            <TouchableOpacity style={styles.botaoControle} onPress={() => setFonte(Math.min(27, fonte + 2))}><Text style={[styles.textoControle, { color: cor }]}>A+</Text></TouchableOpacity>
            {selecionado.linkTexto && (
              <TouchableOpacity style={[styles.botaoTraduzir, { backgroundColor: cor }]} onPress={traduzirPagina}>
                <Text style={styles.textoTraduzir}>{mostrarTraducao ? '🇺🇸 Ver original' : '🇧🇷 Traduzir página'}</Text>
              </TouchableOpacity>
            )}
          </View>
          {(textoAtual || '').split('\n\n').map((estrofe, i) => (
            <Text key={i} style={[styles.estrofe, { fontSize: fonte, lineHeight: fonte + 13, fontFamily: fonteTipo }]}>{estrofe}</Text>
          ))}
          <Text style={styles.numeroPagina}>- Página {total ? pagina + 1 : 0} de {total} -</Text>
          <View style={styles.navegacao}>
            <TouchableOpacity style={[styles.botaoPagina, { backgroundColor: cor }, pagina === 0 && styles.botaoDesligado]} onPress={() => pagina > 0 && mudarPagina(pagina - 1)}>
              <Text style={styles.textoPagina}>← Anterior</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.botaoPagina, { backgroundColor: cor }, pagina >= total - 1 && styles.botaoDesligado]} onPress={() => pagina < total - 1 && mudarPagina(pagina + 1)}>
              <Text style={styles.textoPagina}>Próxima →</Text>
            </TouchableOpacity>
          </View>
          <View style={{ height: 50 }} />
        </ScrollView>
      </View>
    );
  }

  if (selecionado) {
    const favorito = favoritos.includes(selecionado.id);
    const paginaSalva = progressos[selecionado.id] || 0;
    return (
      <View style={styles.fundo}>
        <ScrollView style={styles.tela} bounces={false} overScrollMode="never">
          <View style={styles.topo}>
            <TouchableOpacity onPress={() => setSelecionado(null)}><Text style={[styles.voltar, { color: cor }]}>← Voltar</Text></TouchableOpacity>
            <BotaoConfig />
          </View>
          <Capa livro={selecionado} grande />
          <Text style={[styles.tituloLivro, { fontFamily: fonteTipo }]}>{selecionado.titulo}</Text>
          <Text style={styles.autorGrande}>{selecionado.autor} • {selecionado.categoria} {selecionado.linkTexto ? '• Completo • Traduzível' : `• ${selecionado.paginas.length} páginas`}</Text>
          <Text style={[styles.sinopse, { fontFamily: fonteTipo }]}>{selecionado.sinopse}</Text>
          <TouchableOpacity style={[styles.botaoLer, { backgroundColor: cor }]} onPress={() => abrirLeitura(selecionado)}>
            <Text style={styles.textoBotao}>{paginaSalva > 0 ? `📖 Continuar da página ${paginaSalva + 1}` : '📖 Começar a ler'}</Text>
          </TouchableOpacity>
          {paginaSalva > 0 && (
            <TouchableOpacity style={styles.botaoFav} onPress={() => { setProgressos({ ...progressos, [selecionado.id]: 0 }); }}>
              <Text style={styles.textoFav}>↩️ Recomeçar do início</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.botaoFav} onPress={() => setFavoritos(favorito ? favoritos.filter(id => id !== selecionado.id) : [...favoritos, selecionado.id])}>
            <Text style={styles.textoFav}>{favorito ? '❤️ Na minha biblioteca' : '🤍 Adicionar à biblioteca'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.fundo}>
      <ScrollView style={styles.tela} bounces={false} overScrollMode="never">
        <View style={styles.topo}>
          <Text style={[styles.saudacao, { color: cor }]}>🌙 Boa leitura, {nome} {sobrenome}</Text>
          <BotaoConfig />
        </View>
        <Text style={[styles.logo, { fontFamily: fonteTipo }]}>📚 Biblioteca de {nome}</Text>
        <Text style={styles.sub}>Seus livros, no seu ritmo</Text>
        <TextInput style={styles.busca} placeholder="Buscar na sua biblioteca..." placeholderTextColor="#9A8B7A" value={busca} onChangeText={setBusca} />
        <View style={styles.caixaIA}>
          <Text style={styles.tituloIA}>🤖 IA de sugestões</Text>
          <Text style={styles.textoIA}>Oi, {nome}! Como você tá hoje?</Text>
          <View style={styles.linhaOpcoes}>
            {climas.map(clima => (
              <TouchableOpacity key={clima.nome} style={styles.botaoClima} onPress={() => pedirSugestao(clima)}>
                <Text style={styles.textoClima}>{clima.nome}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {sugestao && (
            <TouchableOpacity style={[styles.cartaoSugestao, { borderColor: cor }]} onPress={() => setSelecionado(sugestao.livro)}>
              {sugestao.livro.capa
                ? <Image source={{ uri: sugestao.livro.capa }} style={styles.capaSugestao} resizeMode="cover" />
                : <Text style={styles.emojiSugestao}>{sugestao.livro.emoji}</Text>}
              <View style={{ flex: 1 }}>
                <Text style={[styles.tituloSugestao, { fontFamily: fonteTipo }]}>{sugestao.livro.titulo}</Text>
                <Text style={styles.motivoSugestao}>{sugestao.motivo}</Text>
                <Text style={[styles.abrirSugestao, { color: cor }]}>Toca pra abrir →</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.botaoPersonalizar} onPress={() => setPersonalizarAberto(!personalizarAberto)}>
          <Text style={styles.textoPersonalizar}>🎨 Personalizar {personalizarAberto ? '▲' : '▼'}</Text>
        </TouchableOpacity>
        {personalizarAberto && <OpcoesPersonalizacao />}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categorias} bounces={false}>
          {categorias.map(cat => (
            <TouchableOpacity key={cat} onPress={() => setCategoria(cat)} style={[styles.botaoCat, categoria === cat && { backgroundColor: cor }]}>
              <Text style={categoria === cat ? styles.textoAtivo : styles.textoCat}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <Text style={[styles.tituloSecao, { fontFamily: fonteTipo }]}>Para você continuar</Text>
        <View style={styles.grade}>
          {filtrados.map(livro => (
            <TouchableOpacity key={livro.id} style={styles.card} onPress={() => setSelecionado(livro)}>
              <Capa livro={livro} />
              <Text style={[styles.nomeLivro, { fontFamily: fonteTipo }]} numberOfLines={2}>{livro.titulo}</Text>
              <Text style={styles.autor}>{livro.autor}</Text>
              <Text style={[styles.categoriaLivro, { color: cor }]}>{livro.categoria} {livro.linkTexto ? '• Completo' : ''} {favoritos.includes(livro.id) ? '❤️' : ''}</Text>
              {(progressos[livro.id] || 0) > 0 && (
                <Text style={styles.progressoLivro}>📖 Página {progressos[livro.id] + 1}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: '#14100D' },
  tela: { flex: 1, backgroundColor: '#14100D', padding: 20, paddingTop: 55 },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  botaoConfig: { backgroundColor: '#241D17', width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#3A2F24' },
  textoConfig: { fontSize: 22 },
  tituloConfig: { fontSize: 30, fontWeight: 'bold', color: '#F5EFE0', marginBottom: 8 },
  caixaIA: { backgroundColor: '#241D17', borderRadius: 15, padding: 16, marginTop: 18, marginBottom: 12, borderWidth: 1, borderColor: '#3A2F24' },
  tituloIA: { color: '#F5EFE0', fontSize: 19, fontWeight: 'bold' },
  textoIA: { color: '#E8DCC8', fontSize: 16, marginVertical: 10 },
  botaoClima: { backgroundColor: '#14100D', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#3A2F24' },
  textoClima: { color: '#F5EFE0', fontWeight: '600' },
  cartaoSugestao: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#14100D', borderRadius: 12, padding: 14, marginTop: 8, borderWidth: 2 },
  capaSugestao: { width: 60, height: 90, borderRadius: 8, marginRight: 14 },
  emojiSugestao: { fontSize: 42, marginRight: 14 },
  tituloSugestao: { color: '#F5EFE0', fontSize: 18, fontWeight: 'bold' },
  motivoSugestao: { color: '#9A8B7A', marginTop: 5, lineHeight: 20 },
  abrirSugestao: { fontWeight: 'bold', marginTop: 7 },
  botaoPersonalizar: { backgroundColor: '#241D17', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#3A2F24' },
  textoPersonalizar: { color: '#F5EFE0', fontWeight: 'bold', fontSize: 16 },
  caixaOpcoes: { backgroundColor: '#241D17', borderRadius: 15, padding: 16, marginVertical: 12, borderWidth: 1, borderColor: '#3A2F24' },
  rotuloPequeno: { color: '#9A8B7A', fontWeight: 'bold', marginTop: 12, marginBottom: 9 },
  linhaOpcoes: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  bolinhaPequena: { width: 38, height: 38, borderRadius: 19, marginRight: 10 },
  bolinhaAtiva: { borderWidth: 3, borderColor: '#FFF' },
  botaoFonte: { backgroundColor: '#14100D', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#3A2F24' },
  textoBotaoFonte: { color: '#F5EFE0', fontWeight: '600', fontSize: 16 },
  exemploFonte: { color: '#F5EFE0', marginLeft: 8 },
  logoLogin: { fontSize: 70, textAlign: 'center' },
  tituloLogin: { fontSize: 32, fontWeight: 'bold', color: '#F5EFE0', textAlign: 'center', marginTop: 10 },
  subLogin: { fontSize: 16, color: '#9A8B7A', marginBottom: 20 },
  rotulo: { color: '#F5EFE0', fontWeight: 'bold', fontSize: 16, marginBottom: 8, marginTop: 15 },
  campo: { backgroundColor: '#241D17', color: '#FFF', padding: 16, borderRadius: 15, fontSize: 17, borderWidth: 1, borderColor: '#3A2F24' },
  botaoEntrar: { padding: 19, borderRadius: 15, alignItems: 'center', marginTop: 10, marginBottom: 50 },
  textoEntrar: { color: '#14100D', fontSize: 18, fontWeight: 'bold' },
  saudacao: { fontSize: 17, fontWeight: '600', flex: 1 },
  logo: { fontSize: 30, fontWeight: 'bold', color: '#F5EFE0' },
  sub: { fontSize: 16, color: '#9A8B7A', marginBottom: 20 },
  busca: { backgroundColor: '#241D17', color: '#FFF', padding: 15, borderRadius: 15, fontSize: 16, borderWidth: 1, borderColor: '#3A2F24' },
  categorias: { marginBottom: 20 },
  botaoCat: { backgroundColor: '#241D17', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#3A2F24' },
  textoCat: { color: '#F5EFE0', fontWeight: '600' },
  textoAtivo: { color: '#14100D', fontWeight: 'bold' },
  tituloSecao: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#F5EFE0' },
  grade: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingBottom: 20 },
  card: { width: '48%', backgroundColor: '#241D17', borderRadius: 12, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#3A2F24' },
  capa: { height: 190, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 10, overflow: 'hidden' },
  capaGrande: { height: 420, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 20, padding: 25, overflow: 'hidden' },
  imagemCapa: { position: 'absolute', width: '100%', height: '100%' },
  emoji: { fontSize: 52 },
  emojiGrande: { fontSize: 80, marginBottom: 15 },
  tituloCapa: { color: '#FFF', fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  autorCapa: { color: '#FFF', fontSize: 16, marginTop: 10, textAlign: 'center' },
  nomeLivro: { fontSize: 15, fontWeight: 'bold', color: '#F5EFE0' },
  autor: { color: '#9A8B7A', marginTop: 4 },
  categoriaLivro: { fontWeight: '600', marginTop: 4 },
  progressoLivro: { color: '#9A8B7A', marginTop: 4, fontSize: 13 },
  voltar: { fontSize: 18, fontWeight: 'bold' },
  tituloLivro: { fontSize: 28, fontWeight: 'bold', color: '#F5EFE0' },
  autorGrande: { fontSize: 16, color: '#9A8B7A', marginVertical: 10 },
  sinopse: { fontSize: 17, lineHeight: 26, marginBottom: 25, color: '#E8DCC8' },
  botaoLer: { padding: 18, borderRadius: 15, alignItems: 'center', marginBottom: 12 },
  textoBotao: { color: '#14100D', fontSize: 18, fontWeight: 'bold' },
  botaoFav: { backgroundColor: '#241D17', padding: 18, borderRadius: 15, alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#3A2F24' },
  textoFav: { fontSize: 16, fontWeight: '600', color: '#F5EFE0' },
  capitulo: { fontSize: 23, fontWeight: 'bold', textAlign: 'center', color: '#F5EFE0', marginBottom: 8 },
  autorPagina: { fontSize: 14, textAlign: 'center', color: '#9A8B7A', fontStyle: 'italic', marginBottom: 15 },
  linha: { height: 1, backgroundColor: '#3A2F24', marginBottom: 20 },
  controles: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 25, flexWrap: 'wrap' },
  botaoControle: { backgroundColor: '#241D17', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#3A2F24' },
  textoControle: { fontWeight: 'bold' },
  botaoTraduzir: { paddingVertical: 11, paddingHorizontal: 16, borderRadius: 20 },
  textoTraduzir: { color: '#14100D', fontWeight: 'bold' },
  estrofe: { textAlign: 'justify', color: '#F5EFE0', marginBottom: 22 },
  numeroPagina: { textAlign: 'center', marginTop: 15, color: '#9A8B7A' },
  navegacao: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 },
  botaoPagina: { paddingVertical: 15, paddingHorizontal: 22, borderRadius: 15 },
  botaoDesligado: { opacity: 0.3 },
  textoPagina: { color: '#14100D', fontWeight: 'bold', fontSize: 16 },
});
