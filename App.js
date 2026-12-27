import React,{useState,useEffect,useRef}from'react';
import{View,Text,StyleSheet,ScrollView,TextInput,TouchableOpacity,Image,Alert,Animated,Dimensions,KeyboardAvoidingView,Platform,Keyboard}from'react-native';
import AsyncStorage from'@react-native-async-storage/async-storage';
const LARGURA=Dimensions.get('window').width,CHAO=100;
const CORES={B:'#6E4A2F',L:'#C89B6A',E:'#0A1628',W:'#FFF',M:'#8B3A2A',G:'#3E9B4F',R:'#D64541',A:'#2E6FB7',Y:'#F4C542',C:'#8A8D93',O:'#E67E22',K:'#2B2B2B',T:'#7ED6C5',H:'#D9A066',D:'#8B5A2B'};
const TUNG_A=['.....GG........','....GGGG.......','...BBBBBB......','..BLLLLLLB.....','..BLWEEWLB...HH','..BLLLLLLB..HHH','..BLLMMLLB.HHH.','.BBLLLLLLBBHH..','.B.BLLLLLLBD...','..BLLLLLLB.....','..BBBBBBBB.....','...B....B......','..BB....BB.....'];
const TUNG_B=['.....GG........','....GGGG.......','...BBBBBB......','..BLLLLLLB.....','..BLWEEWLB....H','..BLLLLLLB...HH','..BLLMMLLB..HHH','.BBLLLLLLBBHHH.','.B.BLLLLLLBD...','..BLLLLLLB.....','..BBBBBBBB.....','....B..B.......','...BB..BB......'];
const LIVRO=['.AAAAAA.','AWAAAAWA','AWAAAAWA','AWAAAAWA','AWAAAAWA','.AAAAAA.'];
const BOMBA=['....YY..','...Y....','..KKKK..','.KKKKKK.','KWKKKKKK','KKKKKKKK','.KKKKKK.','..KKKK..'];
const PEDRA=['........','..CCCC..','.CCCCCC.','CCWCCCCC','CCCCCCCC','CCCCCCCC'];
const CACTO=['...GG...','.G.GG.G.','.G.GG.G.','.GGGGGG.','...GG...','...GG...','...GG...','...GG...'];
const FOGO=['...O....','..OOY...','.OYRYO..','.ORROO..','ORYYYRO.','ORRRRRO.','.OOOOO..'];
const ICONES=[LIVRO,['.RR..RR.','RRRRRRRR','RRRRRRRR','.RRRRRR.','..RRRR..','...RR...'],['...YY...','...YY...','.YYYYYY.','YYYYYYYY','.YYYYYY.','..Y..Y..'],['...YYY..','..YYYY..','.YY.....','.YY.....','..YYYY..','...YYY..'],['..BBBB..','.BLLLLB.','.BLEELB.','.BLLLLB.','..BBBB..','..B..B..'],['....TT..','..TTTT..','TTTTTTTT','.TTTTTT.','..T..T..','........'],['........','B......B','BB....BB','.BBBBBB.','..BBBB..','........'],['....G...','...GGG..','..GGGGG.','.GGGGGG.','....G...','....G...']];
function Pixel({desenho,tamanho=5}){return(<View>{desenho.map((linha,i)=>(<View key={i}style={{flexDirection:'row'}}>{linha.split('').map((letra,j)=>(<View key={j}style={{width:tamanho,height:tamanho,backgroundColor:letra==='.'?'transparent':CORES[letra]}}/>))}</View>))}</View>);}
const PERGUNTAS=[['Quem escreveu Dom Casmurro?',['Machado de Assis','José de Alencar','Monteiro Lobato'],0],['Ubaitaba quer dizer o quê?',['Terra do cacau','Terra das canoas','Rio grande'],1],['Vampiro mais famoso?',['Frankenstein','Sherlock','Drácula'],2],['Campeão olímpico de Ubaitaba?',['Isaquias Queiroz','Pelé','Senna'],0],['Iracema é anagrama de?',['América','Maré','Ceará'],0],['Quem caça a baleia branca?',['Capitão Gancho','Capitão Ahab','Capitão América'],1],['Povos indígenas no Brasil?',['Uns 10','Uns 50','Mais de 300'],2],['Quem escreveu Alice?',['Lewis Carroll','Oscar Wilde','Mark Twain'],0],['Rio de Ubaitaba?',['São Francisco','Rio de Contas','Amazonas'],1],['Guerreiro de O Guarani?',['Ubirajara','Peri','Martim'],1],['Mary Shelley tinha quantos anos?',['18','40','65'],0],['Ubirajara quer dizer?',['Senhor da lança','Filho do rio','Rei da mata'],0]].map(([p,op,certa])=>({p,op,certa}));
const DADOS=`21|55752|Dom Casmurro|Machado de Assis|Português|👀|Bentinho jura que Capitu traiu ele. Traiu ou não?|Ninguém sabe se Capitu traiu
22|54829|Memórias Póstumas de Brás Cubas|Machado de Assis|Português|💀|Um morto conta a própria vida|O narrador já está morto
23|67740|Iracema|José de Alencar|Português|🏹|Iracema se apaixona por um português|Iracema é anagrama de América
24|69187|O Cortiço|Aluísio Azevedo|Português|🏘️|Todo mundo se mete na vida de todo mundo|O cortiço é um personagem vivo
63|38496|Ubirajara: Lenda Tupi|José de Alencar|Português|🏹|Um jovem guerreiro tupi vira chefe|Ubirajara é senhor da lança
64|67724|O Guarani - Volume 1|José de Alencar|Português|🌿|Peri protege Cecília na floresta|Virou ópera de Carlos Gomes
65|67725|O Guarani - Volume 2|José de Alencar|Português|🌿|A continuação de Peri e Cecília|Peri é herói indígena famoso
1|8492|O Rei de Amarelo|Robert W. Chambers|Terror|👑|Uma peça proibida enlouquece quem lê|Inspirou True Detective
78|46581|O Mistério da Escolha|Robert W. Chambers|Terror|🌙|Contos estranhos do Chambers|Veio depois do Rei de Amarelo
79|43702|As Aventuras de um Homem Modesto|Robert W. Chambers|Clássico|🎩|Um homem comum em confusão|Do autor do Rei de Amarelo
80|43703|O Negócio da Vida|Robert W. Chambers|Romance|💼|Amor e ambição na Nova York antiga|Do autor do Rei de Amarelo
81|24389|Tempo de Pássaro Azul|Robert W. Chambers|Romance|🐦|Romance leve do Chambers|Ele escrevia romance por dinheiro
82|24426|Iole|Robert W. Chambers|Aventura|🏹|Aventura na fronteira americana|Do autor do Rei de Amarelo
83|13813|A Lei Comum|Robert W. Chambers|Romance|🎨|Um pintor se apaixona pela modelo|Romance famoso dele
84|24071|Mensageiro Especial|Robert W. Chambers|Aventura|✉️|Espionagem na Guerra Civil|Do autor do Rei de Amarelo
85|14852|A Turma Jovem|Robert W. Chambers|Clássico|🥂|A alta sociedade de Nova York|Do autor do Rei de Amarelo
3|84|Frankenstein|Mary Shelley|Terror|🧟|Um cientista cria uma criatura e abandona ela|Mary tinha 18 anos
4|345|Drácula|Bram Stoker|Terror|🧛|Drácula espalha medo em Londres|É feito de cartas e diários
11|10007|Carmilla|Sheridan Le Fanu|Terror|🩸|Uma vampira misteriosa|Veio antes de Drácula
25|43|O Médico e o Monstro|Robert Louis Stevenson|Terror|🧪|Um médico esconde um monstro|O autor sonhou a história
2|11|Alice no País das Maravilhas|Lewis Carroll|Clássico|🐰|Alice cai num mundo sem sentido|Carroll era matemático
8|174|O Retrato de Dorian Gray|Oscar Wilde|Clássico|🖼️|Ele fica bonito, o retrato envelhece|Único romance de Wilde
17|1400|Grandes Esperanças|Charles Dickens|Clássico|🎩|Um menino pobre recebe uma fortuna|Dickens mudou o final
19|64317|O Grande Gatsby|F. Scott Fitzgerald|Clássico|🥂|Festas luxuosas e amor impossível|Ele morreu achando que fracassou
20|219|Coração das Trevas|Joseph Conrad|Clássico|🌿|Viagem pelo rio Congo|Apocalypse Now é baseado nele
26|98|Um Conto de Duas Cidades|Charles Dickens|Clássico|🇫🇷|Londres e Paris na Revolução|Um dos mais vendidos
27|2554|Crime e Castigo|Fiódor Dostoiévski|Clássico|🪓|Um crime e a culpa que destrói|Ele devia dinheiro
68|28054|Os Irmãos Karamázov|Fiódor Dostoiévski|Clássico|👨‍👦‍👦|Três irmãos e um assassinato|Último livro dele
69|2638|O Idiota|Fiódor Dostoiévski|Clássico|🕊️|Um príncipe bom demais|Um homem perfeitamente bom
70|600|Memórias do Subsolo|Fiódor Dostoiévski|Filosofia|🕳️|Um homem que odeia todo mundo|Primeiro existencialista
71|2197|O Jogador|Fiódor Dostoiévski|Clássico|🎰|Viciado em roleta perde tudo|Escrito em 26 dias
72|5200|A Metamorfose|Franz Kafka|Clássico|🪳|Gregor acorda virado inseto|Kafka pediu pra queimarem tudo
73|7849|O Processo|Franz Kafka|Clássico|⚖️|Julgado sem saber o crime|Daí vem kafkiano
74|1998|Assim Falou Zaratustra|Friedrich Nietzsche|Filosofia|⛰️|Deus está morto, anuncia Zaratustra|Super-homem e eterno retorno
75|4363|Além do Bem e do Mal|Friedrich Nietzsche|Filosofia|♟️|Questiona certo e errado|Explica o Zaratustra
76|52881|A Gaia Ciência|Friedrich Nietzsche|Filosofia|☀️|Deus está morto, pela primeira vez|Eterno retorno aqui
77|52190|Crepúsculo dos Ídolos|Friedrich Nietzsche|Filosofia|🔨|Filosofando com um martelo|Escrito em poucos dias
29|46|Um Conto de Natal|Charles Dickens|Clássico|🎄|Um avarento recebe três fantasmas|Criou o Natal moderno
32|1232|O Príncipe|Nicolau Maquiavel|Filosofia|♟️|Manual de como ter poder|Daí vem maquiavélico
5|1342|Orgulho e Preconceito|Jane Austen|Romance|💌|Elizabeth e Darcy se odeiam primeiro|Publicado sem o nome dela
15|1260|Jane Eyre|Charlotte Brontë|Romance|🕯️|Governanta numa mansão de segredos|Publicado com nome de homem
16|768|O Morro dos Ventos Uivantes|Emily Brontë|Romance|🌪️|Amor obsessivo numa casa isolada|Único livro da Emily
6|2701|Moby Dick|Herman Melville|Aventura|🐋|Capitão obcecado caça a baleia branca|Virou clássico depois
12|120|A Ilha do Tesouro|Robert Louis Stevenson|Aventura|🏴‍☠️|Mapa, piratas e tesouro|O X no mapa nasceu aqui
18|74|As Aventuras de Tom Sawyer|Mark Twain|Aventura|🛶|Menino arteiro no Mississippi|Mark Twain é nome falso
28|76|As Aventuras de Huckleberry Finn|Mark Twain|Aventura|🚣|Foge de casa numa jangada|Maior livro americano
30|829|As Viagens de Gulliver|Jonathan Swift|Aventura|🧭|Gente minúscula e gigantes|Zoação com políticos
31|215|O Chamado da Floresta|Jack London|Aventura|🐺|Cachorro vira lobo no gelo|Ele viveu no Alasca
7|1661|As Aventuras de Sherlock Holmes|Arthur Conan Doyle|Mistério|🔍|Casos impossíveis com Watson|O autor tentou matar o Holmes
13|35|A Máquina do Tempo|H. G. Wells|Ficção|⏳|Viagem pro futuro distante|Inventou a máquina do tempo
14|36|A Guerra dos Mundos|H. G. Wells|Ficção|👽|Marcianos invadem a Terra|O rádio assustou todo mundo
41|16|Peter Pan|J. M. Barrie|Kids|🧚|Menino que nunca cresce|Nasceu numa peça
42|55|O Mágico de Oz|L. Frank Baum|Kids|🌪️|Tornado leva Dorothy pra Oz|Sapatinhos prateados no livro
43|236|O Livro da Selva|Rudyard Kipling|Kids|🐻|Mogli criado por lobos|Kipling nasceu na Índia
44|289|O Vento nos Salgueiros|Kenneth Grahame|Kids|🐸|Sapo, Rato, Toupeira e Texugo|Inventou contando pro filho
45|1448|Heidi|Johanna Spyri|Kids|🏔️|Menininha com o avô nas montanhas|Desenho famoso no mundo
46|113|O Jardim Secreto|Frances Hodgson Burnett|Kids|🌷|Um jardim trancado e abandonado|Também escreveu A Princesinha
47|45|Anne de Green Gables|L. M. Montgomery|Kids|👒|Órfã ruiva e falante numa fazenda|Sucesso há 100 anos
48|500|Pinóquio|Carlo Collodi|Kids|🤥|Boneco quer virar menino|No original é mais arteiro
49|2591|Contos dos Irmãos Grimm|Irmãos Grimm|Kids|🏰|Branca de Neve, Cinderela e mais|Originais assustadores
50|1597|Contos de Andersen|Hans Christian Andersen|Kids|🦢|Patinho Feio e Pequena Sereia|Era pobre, virou contador
51|2781|Histórias Assim Mesmo|Rudyard Kipling|Kids|🐘|Como o elefante ganhou a tromba|Ele desenhava tudo
52|271|Beleza Negra|Anna Sewell|Kids|🐴|Um cavalo conta a própria vida|Ditou pra mãe, doente
53|146|A Princesinha|Frances Hodgson Burnett|Kids|👑|Sara perde tudo, age como princesa|Virou filme várias vezes
54|1450|Pollyanna|Eleanor H. Porter|Kids|☀️|Sempre acha motivo pra ficar contente|Daí vem Pollyanna otimista
55|770|Cinco Crianças e um Segredo|E. Nesbit|Kids|🧞|Uma fada da areia realiza desejos|Inspirou livros de magia
56|1874|As Crianças da Estrada de Ferro|E. Nesbit|Kids|🚂|Irmãos perto de uma estação|Querido na Inglaterra
57|1018|Os Bebês da Água|Charles Kingsley|Kids|🐚|Menino vira bebê da água|Protegeu crianças trabalhadoras
58|701|A Princesa e o Goblin|George MacDonald|Kids|👸|Princesinha contra os goblins|Inspirou Tolkien
59|12|Alice Através do Espelho|Lewis Carroll|Kids|♟️|Tabuleiro de xadrez vivo|Continuação de Alice
60|514|Mulherzinhas|Louisa May Alcott|Kids|👭|Quatro irmãs crescendo|A autora é a Jo
61|24714|Contos de Fadas do Brasil|Elsie Spicer Eells|Kids|🇧🇷|Saci e lendas brasileiras|Como a noite nasceu
62|21678|Histórias de Gigantes do Brasil|Elsie Spicer Eells|Kids|🌳|Gigantes, rios e florestas|Mesma autora dos Contos`;
const livros=DADOS.split('\n').map(linha=>{const[id,g,titulo,autor,categoria,emoji,sinopse,curiosidade]=linha.split('|');return{id:+id,titulo,autor,categoria,emoji,sinopse,curiosidade,cor:'#16283F',idioma:categoria==='Português'?'PT':'EN',capitulo:'Livro completo',capa:`https://www.gutenberg.org/cache/epub/${g}/pg${g}.cover.medium.jpg`,linkTexto:`https://www.gutenberg.org/cache/epub/${g}/pg${g}.txt`,paginas:['Carregando...']};});
livros.push(
{id:9,titulo:'O Pequeno Príncipe',autor:'Antoine de Saint-Exupéry',categoria:'Clássico',cor:'#1A5276',emoji:'⭐',idioma:'PT',curiosidade:'O autor caiu no deserto do Saara',sinopse:'Um piloto encontra um príncipe de outro planeta',capitulo:'Capítulo I e II',paginas:['Quando eu tinha seis anos, vi uma gravura magnífica num livro sobre a floresta virgem. Representava uma jiboia que engolia um animal.\n\nAs jiboias engolem a presa inteira, sem mastigar.','Mostrei minha obra às pessoas grandes.\n\nResponderam: por que um chapéu assustaria alguém?\n\nMeu desenho não era um chapéu. Era uma jiboia digerindo um elefante.','Vivi sozinho, até que tive uma pane no deserto do Saara.','Ao amanhecer, uma vozinha me despertou:\n\n- Por favor, desenha-me um carneiro?']},
{id:66,titulo:'Ubaitaba, Terra das Canoas',autor:'Biblioteca de Breno',categoria:'Português',cor:'#21618C',emoji:'🛶',idioma:'PT',curiosidade:'Ubaitaba quer dizer terra das canoas',sinopse:'Rio de Contas, canoas, cacau e Isaquias Queiroz',capitulo:'Livro da Biblioteca',paginas:['🛶 Capítulo 1 - Um nome tupi\n\nUbaitaba, no sul da Bahia, quer dizer terra das canoas.','🌊 Capítulo 2 - O Rio de Contas\n\nPor muito tempo o rio foi estrada, tudo chegava de canoa.','🐟 Capítulo 3 - Viver do rio\n\nQuem mora perto do rio aprende onde o peixe fica.','🌿 Capítulo 4 - Antes da cidade\n\nAquela terra já era conhecida pelos povos indígenas.','🏘️ Capítulo 5 - A cidade cresce\n\nA ponte sobre o Rio de Contas virou símbolo da cidade.','🍫 Capítulo 6 - Terra do cacau\n\nUbaitaba faz parte da história do cacau no sul da Bahia.','🎉 Capítulo 7 - Festa e fé\n\nFestas juninas juntam a cidade inteira.','🏅 Capítulo 8 - O menino da canoa\n\nIsaquias Queiroz começou a remar menino no Rio de Contas.','🥇 Capítulo 9 - Pro mundo\n\nOuro olímpico em Tóquio, nascido na terra das canoas.','🌱 Capítulo 10 - Cuidar do rio\n\nCuidar do Rio de Contas é cuidar de Ubaitaba.','🪵 Capítulo 11 - Identidade\n\nFalar Ubaitaba é falar uma palavra indígena. Fim.']},
{id:67,titulo:'Identidade Indígena: Quem Somos',autor:'Biblioteca de Breno',categoria:'Português',cor:'#6E2C00',emoji:'🏹',idioma:'PT',curiosidade:'Mais de 300 povos indígenas no Brasil',sinopse:'Muitos povos, muitas línguas, terra e respeito',capitulo:'Livro da Biblioteca',paginas:['🏹 Capítulo 1 - Não é um povo só\n\nMais de 300 povos indígenas, cada um com sua língua.','🗣️ Capítulo 2 - Muitas línguas\n\nMais de 150 línguas indígenas vivas no Brasil.','🍍 Capítulo 3 - Palavras que você usa\n\nAbacaxi, pipoca, tapioca... e Ubaitaba, Itabuna, Ilhéus.','🌳 Capítulo 4 - A floresta é casa\n\nFloresta e rio são parentes, são vida.','🎨 Capítulo 5 - Arte e corpo\n\nCada grafismo conta uma história.','📚 Capítulo 6 - Nos livros\n\nHoje os povos indígenas contam a própria história.','⚔️ Capítulo 7 - História difícil\n\nPerderam terras, mas resistiram.','🛶 Capítulo 8 - Perto da gente\n\nNa Bahia: pataxó, tupinambá, kiriri e outros.','🤝 Capítulo 9 - Respeito\n\nChamar cada povo pelo nome certo.','🌱 Capítulo 10 - Quem somos\n\nConhecer isso é conhecer quem a gente é. Fim.']});
const categorias=['Todos','Português','Terror','Clássico','Filosofia','Romance','Aventura','Mistério','Fantasia','Ficção','Kids'];
const cores=['#58D68D','#C9A86A','#9B7EDE','#5DADE2','#EC7063','#F194C8','#F39C5A','#48C9B0','#F4D03F','#BB8FCE','#F5EFE0','#82E0AA'];
const fontes=[['Livro','Georgia'],['Clássica','Times New Roman'],['Moderna',undefined],['Máquina','Courier'],['Limpa','Verdana'],['Suave','Arial'],['Elegante','Palatino'],['Antiga','Baskerville']];
const climas=[['😱 Quero medo','Terror'],['🧠 Quero pensar','Filosofia'],['✨ Quero magia','Fantasia'],['❤️ Quero romance','Romance'],['🔍 Quero mistério','Mistério'],['🚀 Quero ficção','Ficção'],['🇧🇷 Em português','Português'],['🧸 Quero Kids','Kids'],['🎲 Surpreende-me',null]];
const perguntasRapidas=['Me recomenda um livro','Outro','Faz um quiz comigo','O que eu já li?','Conta uma curiosidade','Tô entediado'];
const embaralhar=l=>[...l].sort((a,b)=>((a.id*2654435761)%1000)-((b.id*2654435761)%1000));
const semAcento=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export default function App(){
const[entrou,setEntrou]=useState(false),[aba,setAba]=useState('inicio'),[nome,setNome]=useState(''),[sobrenome,setSobrenome]=useState(''),[cor,setCor]=useState('#5DADE2'),[categoria,setCategoria]=useState('Todos'),[busca,setBusca]=useState(''),[selecionado,setSelecionado]=useState(null),[favoritos,setFavoritos]=useState([]),[progressos,setProgressos]=useState({}),[totais,setTotais]=useState({}),[historico,setHistorico]=useState([]),[diasEntrados,setDiasEntrados]=useState([]),[livrosExtras,setLivrosExtras]=useState([]),[lateralAberta,setLateralAberta]=useState(true);
const[paginaCatalogo,setPaginaCatalogo]=useState(1),[paginaKids,setPaginaKids]=useState(1),[paginaPT,setPaginaPT]=useState(1),[buscandoPT,setBuscandoPT]=useState(false),[mostrarQuantos,setMostrarQuantos]=useState(32),[mostrarKids,setMostrarKids]=useState(20),[carregandoMais,setCarregandoMais]=useState(false),[dadosCarregados,setDadosCarregados]=useState(false);
const[lendo,setLendo]=useState(false),[pagina,setPagina]=useState(0),[paginaDigitada,setPaginaDigitada]=useState(''),[fonte,setFonte]=useState(19),[fonteTipo,setFonteTipo]=useState('Georgia'),[paginasLivro,setPaginasLivro]=useState([]),[carregando,setCarregando]=useState(false),[traduzindo,setTraduzindo]=useState(false),[traducoes,setTraducoes]=useState({}),[mostrarTraducao,setMostrarTraducao]=useState(false);
const[sugestao,setSugestao]=useState(null),[falaTung,setFalaTung]=useState(''),[pergunta,setPergunta]=useState(''),[mensagens,setMensagens]=useState([{de:'ia',texto:'Opa! Chegou. Eu tava aqui batendo minha madeirinha esperando você. Quer ler, jogar, ou só conversar?'}]),[ultimaCategoriaIA,setUltimaCategoriaIA]=useState(null),[ultimoLivroIA,setUltimoLivroIA]=useState(null),[quizIA,setQuizIA]=useState(null),[tecladoAberto,setTecladoAberto]=useState(false),[digitandoIA,setDigitandoIA]=useState(false);
const[somLigado,setSomLigado]=useState(true),[musicaLigada,setMusicaLigada]=useState(false),[indiceMusica,setIndiceMusica]=useState(0),[volumeMusica,setVolumeMusica]=useState(.5),[volumeEfeitos,setVolumeEfeitos]=useState(.7);
const somMusicaRef=useRef(null),efeitosRef=useRef(null),conversaRef=useRef(null);
const[telaJogo,setTelaJogo]=useState('menu'),[recorde,setRecorde]=useState(0),[,setTick]=useState(0);
const pulso=useRef(new Animated.Value(1)).current,salto=useRef(new Animated.Value(0)).current,tremida=useRef(new Animated.Value(0)).current,fadeTela=useRef(new Animated.Value(1)).current,fadePagina=useRef(new Animated.Value(1)).current,giroDisco=useRef(new Animated.Value(0)).current;
const todosLivros=[...livros,...livrosExtras],hoje=()=>new Date().toISOString().slice(0,10);
const sequencia=()=>{let t=0;const d=new Date();while(diasEntrados.includes(d.toISOString().slice(0,10))){t++;d.setDate(d.getDate()-1);}return t;};
const porcentagem=l=>totais[l.id]?Math.min(100,Math.round(((progressos[l.id]||0)+1)/totais[l.id]*100)):null;
const terminado=l=>porcentagem(l)>=100;
const estiloTela={opacity:fadeTela,transform:[{translateX:fadeTela.interpolate({inputRange:[0,1],outputRange:[24,0]})}]};
const estiloPagina={opacity:fadePagina,transform:[{translateX:fadePagina.interpolate({inputRange:[0,1],outputRange:[36,0]})}]};
const telaEstilo=[styles.tela,{paddingLeft:lateralAberta?84:20}];
useEffect(()=>{if(aba!=='ia')return;const a=Animated.loop(Animated.sequence([Animated.timing(pulso,{toValue:1.08,duration:600,useNativeDriver:true}),Animated.timing(pulso,{toValue:1,duration:600,useNativeDriver:true})]));a.start();return()=>{a.stop();pulso.setValue(1);};},[aba]);
useEffect(()=>{const a=Animated.loop(Animated.sequence([Animated.timing(salto,{toValue:-14,duration:380,useNativeDriver:true}),Animated.timing(salto,{toValue:0,duration:380,useNativeDriver:true})]));a.start();return()=>a.stop();},[]);
useEffect(()=>{if(!musicaLigada){giroDisco.stopAnimation();return;}const a=Animated.loop(Animated.timing(giroDisco,{toValue:1,duration:2600,useNativeDriver:true}));a.start();return()=>a.stop();},[musicaLigada]);
useEffect(()=>{fadeTela.setValue(0);Animated.timing(fadeTela,{toValue:1,duration:260,useNativeDriver:true}).start();},[aba,telaJogo]);
useEffect(()=>{if(!lendo)return;fadePagina.setValue(0);Animated.timing(fadePagina,{toValue:1,duration:300,useNativeDriver:true}).start();},[pagina,mostrarTraducao]);
useEffect(()=>{const a=Keyboard.addListener('keyboardDidShow',()=>{setTecladoAberto(true);setTimeout(()=>conversaRef.current?.scrollToEnd({animated:true}),100);});const b=Keyboard.addListener('keyboardDidHide',()=>setTecladoAberto(false));return()=>{a.remove();b.remove();};},[]);
useEffect(()=>{const e=setTimeout(()=>conversaRef.current?.scrollToEnd({animated:true}),120);return()=>clearTimeout(e);},[mensagens,aba,digitandoIA]);
useEffect(()=>{(async()=>{try{const salvo=await AsyncStorage.getItem('bibliotecaDoBreno');let dias=[];if(salvo){const d=JSON.parse(salvo);if(d.nome){setNome(d.nome);setEntrou(true);}if(d.sobrenome)setSobrenome(d.sobrenome);if(d.cor)setCor(d.cor);if(d.fonte)setFonte(d.fonte);if(d.fonteTipo!==undefined)setFonteTipo(d.fonteTipo);if(d.somLigado!==undefined)setSomLigado(d.somLigado);if(d.lateralAberta!==undefined)setLateralAberta(d.lateralAberta);if(d.indiceMusica!==undefined)setIndiceMusica(d.indiceMusica);if(d.volumeMusica!==undefined)setVolumeMusica(Math.max(.3,d.volumeMusica));if(d.volumeEfeitos!==undefined)setVolumeEfeitos(d.volumeEfeitos);if(d.favoritos)setFavoritos(d.favoritos);if(d.progressos)setProgressos(d.progressos);if(d.totais)setTotais(d.totais);if(d.historico)setHistorico(d.historico);if(d.livrosExtras)setLivrosExtras(d.livrosExtras);if(d.paginaCatalogo)setPaginaCatalogo(d.paginaCatalogo);if(d.paginaKids)setPaginaKids(d.paginaKids);if(d.paginaPT)setPaginaPT(d.paginaPT);if(d.recorde)setRecorde(d.recorde);if(d.mensagens?.length)setMensagens(d.mensagens);if(d.ultimaCategoriaIA)setUltimaCategoriaIA(d.ultimaCategoriaIA);if(d.quizIA)setQuizIA(d.quizIA);if(d.ultimoLivroIAId){const a=[...livros,...(d.livrosExtras||[])].find(l=>l.id===d.ultimoLivroIAId);if(a)setUltimoLivroIA(a);}if(d.diasEntrados)dias=d.diasEntrados;}if(!dias.includes(hoje()))dias=[...dias,hoje()];setDiasEntrados(dias);}catch(e){setDiasEntrados([hoje()]);}setDadosCarregados(true);})();},[]);
useEffect(()=>{if(dadosCarregados)AsyncStorage.setItem('bibliotecaDoBreno',JSON.stringify({nome,sobrenome,cor,fonte,fonteTipo,somLigado,lateralAberta,indiceMusica,volumeMusica,volumeEfeitos,favoritos,progressos,totais,historico,diasEntrados,livrosExtras,paginaCatalogo,paginaKids,paginaPT,recorde,mensagens:mensagens.slice(-100),ultimaCategoriaIA,quizIA,ultimoLivroIAId:ultimoLivroIA?.id})).catch(()=>{});},[nome,sobrenome,cor,fonte,fonteTipo,somLigado,lateralAberta,indiceMusica,volumeMusica,volumeEfeitos,favoritos,progressos,totais,historico,diasEntrados,livrosExtras,paginaCatalogo,paginaKids,paginaPT,recorde,mensagens,ultimaCategoriaIA,quizIA,ultimoLivroIA,dadosCarregados]);
const filtradosBase=todosLivros.filter(l=>{const texto=(l.titulo+' '+l.autor).toLowerCase();if(busca.trim())return busca.toLowerCase().split(/\s+/).every(p=>texto.includes(p));return categoria==='Todos'||l.categoria===categoria;});
const filtrados=categoria==='Todos'&&!busca?embaralhar(filtradosBase):filtradosBase;
const livrosKids=embaralhar(todosLivros.filter(l=>l.categoria==='Kids'));
const livrosBrasil=[66,67,63,64,65,23].map(id=>todosLivros.find(l=>l.id===id)).filter(Boolean);
const livrosRei=[1,78,79,80,81,82,83,84,85].map(id=>todosLivros.find(l=>l.id===id)).filter(Boolean);
const emLeitura=todosLivros.filter(l=>historico.map(h=>h.id).includes(l.id));
const ultimoLido=()=>historico.length?todosLivros.find(l=>l.id===historico[historico.length-1].id)||null:null;
const falar=(texto,livro=null)=>{setFalaTung(texto);setSugestao(livro);};
const MUSICAS=[
{nome:'Piano pra ler',emoji:'🎹',url:'https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Kevin_MacLeod/Classical_Sampler/Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_1.mp3'},
{nome:'Tarde leve',emoji:'🌤️',url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'},
{nome:'Pensando quieto',emoji:'🌙',url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'}];
const SONS={
peido:'https://www.myinstants.com/media/sounds/fart-with-reverb.mp3',
moeda:'https://www.myinstants.com/media/sounds/super-mario-coin-sound.mp3',
tropeco:'https://www.myinstants.com/media/sounds/vine-boom.mp3',
carta:'https://www.myinstants.com/media/sounds/pop-sound-effect.mp3',
par:'https://www.myinstants.com/media/sounds/ding-sound-effect_2.mp3',
plim:'https://www.myinstants.com/media/sounds/apple-pay-sound-effect.mp3',
explosao:'https://www.myinstants.com/media/sounds/explosion-sound-effect.mp3',
ding:'https://www.myinstants.com/media/sounds/correct-answer-sound-effect.mp3',
buzina:'https://www.myinstants.com/media/sounds/wrong-answer-sound-effect.mp3',
enviar:'https://www.myinstants.com/media/sounds/pop-sound-effect.mp3',
receber:'https://www.myinstants.com/media/sounds/ding-sound-effect_2.mp3',
livro:'https://www.myinstants.com/media/sounds/page-flip-sound-effect.mp3'};
const tocarSom=async(nomeSom)=>{
  if(!somLigado||!SONS[nomeSom])return;
  try{
    const{createAudioPlayer,setAudioModeAsync}=require('expo-audio');
    await setAudioModeAsync({playsInSilentMode:true});
    if(!efeitosRef.current)efeitosRef.current={};
    if(!efeitosRef.current[nomeSom])efeitosRef.current[nomeSom]=createAudioPlayer({uri:SONS[nomeSom]});
    const player=efeitosRef.current[nomeSom];
    player.volume=volumeEfeitos;
    if(player.isLoaded)await player.seekTo(0);
    player.play();
  }catch(e){}
};
const pararMusica=()=>{try{if(somMusicaRef.current){somMusicaRef.current.pause();somMusicaRef.current.remove();}}catch(e){}somMusicaRef.current=null;setMusicaLigada(false);};
const tocarMusica=async(indice)=>{
  pararMusica();
  try{
    const{createAudioPlayer,setAudioModeAsync}=require('expo-audio');
    await setAudioModeAsync({playsInSilentMode:true});
    const player=createAudioPlayer({uri:MUSICAS[indice].url});
    player.loop=true;player.volume=volumeMusica;player.play();
    somMusicaRef.current=player;setIndiceMusica(indice);setMusicaLigada(true);
  }catch(e){Alert.alert('Não consegui tocar',String(e&&e.message?e.message:e));}
};
const alternarMusica=()=>musicaLigada?pararMusica():tocarMusica(indiceMusica);
const trocarMusica=d=>tocarMusica((indiceMusica+d+MUSICAS.length)%MUSICAS.length);
const ajustarVolumeMusica=delta=>{const novo=Math.min(1,Math.max(0,Math.round((volumeMusica+delta)*100)/100));setVolumeMusica(novo);try{if(somMusicaRef.current)somMusicaRef.current.volume=novo;}catch(e){}};
const ajustarVolumeEfeitos=d=>setVolumeEfeitos(Math.min(1,Math.max(0,Math.round((volumeEfeitos+d)*100)/100)));
const responderIA=textoOriginal=>{const t=semAcento(textoOriginal),tem=(...p)=>p.some(x=>t.includes(x)),fala=(...o)=>o[Math.floor(Math.random()*o.length)],lidos=historico.map(h=>h.id);
const recomendar=(cat,comeco='')=>{let op=cat?todosLivros.filter(l=>l.categoria===cat):todosLivros;const novos=op.filter(l=>!lidos.includes(l.id));if(novos.length)op=novos;if(ultimoLivroIA&&op.length>1)op=op.filter(l=>l.id!==ultimoLivroIA.id);const livro=op[Math.floor(Math.random()*op.length)];if(!livro)return'Desse tipo eu não tenho nenhum ainda.';setUltimaCategoriaIA(livro.categoria);setUltimoLivroIA(livro);return`${comeco||fala('Ó, pensei num aqui: ','Sabe o que você ia curtir? ','Deixa eu ver... já sei. ')}"${livro.titulo}", do ${livro.autor}. ${livro.sinopse}${livro.curiosidade?' Curiosidade: '+livro.curiosidade:''} Fala "outro" que eu troco.`;};
if(quizIA){const ok=quizIA.respostas.some(r=>t.includes(semAcento(r)));setQuizIA(null);return ok?`Isso aí, ${nome}! ${quizIA.explicacao} Quer outra?`:`Quase... era ${quizIA.certa}. ${quizIA.explicacao} Bora outra?`;}
if(tem('quiz','me testa')){const qs=[['quem escreveu Dom Casmurro?',['machado'],'Machado de Assis','Ninguém sabe se Capitu traiu.'],['Ubaitaba quer dizer o quê em tupi?',['canoa'],'terra das canoas','O campeão nasceu lá.'],['qual rio passa por Ubaitaba?',['contas'],'Rio de Contas','Isaquias começou nele.'],['quantos povos indígenas tem no Brasil?',['300','trezentos'],'mais de 300','Cada um com sua língua.'],['quem escreveu Frankenstein?',['mary','shelley'],'Mary Shelley','Ela tinha 18 anos.'],['quem acorda virado inseto no Kafka?',['gregor','samsa'],'Gregor Samsa','Nem conseguiu trabalhar.'],['quem falou que Deus está morto?',['nietzsche'],'Nietzsche','Criar os próprios valores.']].map(([q,respostas,certa,explicacao])=>({q,respostas,certa,explicacao}));const e=qs[Math.floor(Math.random()*qs.length)];setQuizIA(e);return fala('Valendo: '+e.q,'Lá vai: '+e.q);}
if(tem('musica','toca uma'))return'A música fica na barra da esquerda, no 🎵. Se ela tiver fechada, aperta o ☰.';
if(tem('entediado','tedio'))return'Entediado? Quiz, jogos, ou eu escolho um livro.';
if(tem('triste','to mal'))return`Ô, ${nome}... quer me contar o que foi? Eu fico aqui.`;
if(tem('cansado','sono'))return'Lê só uma pagininha e descansa, combinado?';
if(tem('feliz','to bem'))return`Aí sim, ${nome}! Quer livro novo ou quiz?`;
if(tem('piada'))return fala('Por que o livro foi ao médico? Muitas páginas em branco.','Por que a canoa nunca se perde? Segue o Rio de Contas.');
if(tem('obrigado','valeu'))return'Imagina, pra isso que eu tô aqui.';
if(tem('te amo','voce e legal','meu amigo'))return`Você é meu leitor favorito, ${nome}.`;
if(tem('seu nome','quem e voce'))return'Sou o Tung Tung Sahur, guardião dos livros.';
if(tem('madeira','taco'))return'Minha madeirinha de acordar gente.';
if(tem('ola','oi','bom dia','boa noite','eai'))return fala(`Opa, ${nome}! Como você tá hoje?`,'Oi! Ler, jogar ou conversar?');
if(tem('como voce ta','tudo bem'))return'Tô bem, obrigado. E você?';
if(tem('o que eu ja li','ja li')){if(!emLeitura.length)return'Ainda nenhum. Quer que eu indique?';return`Você leu ${[...emLeitura].reverse().slice(0,3).map(l=>'"'+l.titulo+'"').join(', ')}. Terminou ${todosLivros.filter(terminado).length}, favoritos ${favoritos.length}.`;}
if(tem('recorde'))return recorde>0?`Recorde da corrida: ${recorde}. Quer quebrar?`:'Ainda sem recorde. Vai nos jogos!';
if(t.trim()==='outro'||tem('troca','nao gostei'))return recomendar(ultimaCategoriaIA,'Tá, esse não. Que tal ');
if(tem('parecido')&&ultimoLivroIA)return recomendar(ultimoLivroIA.categoria,`Parecido com "${ultimoLivroIA.titulo}"? `);
if(tem('rei de amarelo','chambers'))return'Cuidado, quem lê a peça enlouquece. Tem prateleira do Chambers no início.';
if(tem('dostoievski'))return'Tem Crime e Castigo, Karamázov, O Idiota, O Jogador e Subsolo. Escolho um?';
if(tem('kafka'))return'Tem A Metamorfose e O Processo aqui.';
if(tem('nietzsche'))return'Tem quatro dele na categoria Filosofia.';
if(tem('isaquias'))return'Orgulho de Ubaitaba, ouro em Tóquio.';
if(tem('ubaitaba'))return'Terra das canoas, no Rio de Contas. Tem livro dela aqui.';
if(tem('indigena','tupi'))return'Mais de 300 povos, cada um com sua língua.';
if(tem('jogo','jogar'))return'Jogos ficam na barra da esquerda, no 🎮.';
if(tem('traduz','portugues'))return'Abre o livro e aperta "Achar versão em português".';
if(tem('curiosidade')){const lista=todosLivros.filter(l=>l.curiosidade),livro=lista[Math.floor(Math.random()*lista.length)];setUltimoLivroIA(livro);return`Sabia? ${livro.curiosidade} É do "${livro.titulo}".`;}
if(tem('recomend','indica','o que ler','qual livro','escolhe','quero ler')){const mapa=[['terror','Terror'],['medo','Terror'],['filosofia','Filosofia'],['pensar','Filosofia'],['romance','Romance'],['aventura','Aventura'],['misterio','Mistério'],['ficcao','Ficção'],['fantasia','Fantasia'],['magia','Fantasia'],['classico','Clássico'],['portugues','Português'],['kids','Kids']],a=mapa.find(([p])=>t.includes(p));return a?recomendar(a[1],a[1]+'? Boa. '):recomendar(null);}
const palavras=t.split(/\s+/).filter(p=>p.length>2);let melhor=null,notaMax=0;
for(const livro of todosLivros){let nota=0;for(const p of palavras){if(semAcento(livro.titulo).includes(p))nota+=3;if(semAcento(livro.autor).includes(p))nota+=2;}if(nota>notaMax){notaMax=nota;melhor=livro;}}
if(melhor&&notaMax>=3){setUltimoLivroIA(melhor);setUltimaCategoriaIA(melhor.categoria);return`"${melhor.titulo}", do ${melhor.autor}. ${melhor.sinopse} Quer parecido?`;}
return fala('Não entendi direito. Indico livro, faço quiz, conto curiosidade...','Quer recomendação, jogar, ou conversar?');};
const enviarPergunta=texto=>{const final=(texto||pergunta).trim();if(!final||digitandoIA)return;setPergunta('');tocarSom('enviar');if(semAcento(final).includes('apaga a conversa')||semAcento(final).includes('esquece tudo')){setMensagens([{de:'ia',texto:'Pronto, apaguei nossa conversa. Oi, de novo!'}]);setQuizIA(null);setUltimoLivroIA(null);setUltimaCategoriaIA(null);return;}setMensagens(m=>[...m,{de:'voce',texto:final}]);setDigitandoIA(true);const resposta=responderIA(final);setTimeout(()=>{setDigitandoIA(false);setMensagens(m=>[...m,{de:'ia',texto:resposta}]);tocarSom('receber');},1100+Math.random()*1400+Math.min(1800,resposta.length*12));};
const categoriaDoLivro=l=>{if(l.languages?.includes('pt'))return'Português';const a=(l.subjects||[]).join(' ').toLowerCase();if(a.includes('children'))return'Kids';if(a.includes('horror'))return'Terror';if(a.includes('philosophy'))return'Filosofia';if(a.includes('mystery'))return'Mistério';if(a.includes('science fiction'))return'Ficção';if(a.includes('fantasy'))return'Fantasia';if(a.includes('romance'))return'Romance';if(a.includes('adventure'))return'Aventura';return'Clássico';};
const buscarCatalogo=async(parametros)=>{const dados=await Promise.race([fetch(`https://gutendex.com/books?${parametros}`).then(r=>r.json()),new Promise((_,rej)=>setTimeout(()=>rej(new Error('demorou')),20000))]);return(dados.results||[]).filter(l=>Object.keys(l.formats).some(k=>k.startsWith('text/plain'))).map(l=>({id:100000+l.id,titulo:l.title,autor:l.authors?.[0]?l.authors[0].name.split(', ').reverse().join(' '):'Autor desconhecido',categoria:categoriaDoLivro(l),cor:'#16283F',emoji:'📖',idioma:l.languages?.includes('pt')?'PT':'EN',curiosidade:'',sinopse:l.summaries?.[0]||'Livro completo do Project Gutenberg.',capitulo:'Livro completo',capa:l.formats['image/jpeg']||null,linkTexto:l.formats[Object.keys(l.formats).find(k=>k.startsWith('text/plain'))],paginas:['Carregando...']}));};
const juntarLivros=novos=>setLivrosExtras(atual=>[...atual,...novos.filter(n=>![...livros,...atual].some(x=>x.id===n.id))]);
useEffect(()=>{const termo=busca.trim();if(termo.length<3)return;let cancelado=false;const espera=setTimeout(async()=>{falar('Tung tung... procurando no catálogo inteiro.');try{const achados=await buscarCatalogo(`search=${encodeURIComponent(termo)}`);if(cancelado)return;juntarLivros(achados);setMostrarQuantos(32);falar(achados.length?'Olha os resultados aí embaixo.':'Não achei nada com esse nome.');}catch(e){if(!cancelado)falar('Não consegui buscar agora.');}},900);return()=>{cancelado=true;clearTimeout(espera);};},[busca]);
const carregarMais=async()=>{if(mostrarQuantos<filtrados.length){setMostrarQuantos(mostrarQuantos+20);return;}if(carregandoMais)return;setCarregandoMais(true);try{juntarLivros(await buscarCatalogo(`page=${paginaCatalogo}`));setPaginaCatalogo(paginaCatalogo+1);setMostrarQuantos(mostrarQuantos+20);falar('Misturei mais livros aí.');}catch(e){falar('Site dos livros lento agora.');}setCarregandoMais(false);};
const carregarMaisKids=async()=>{if(mostrarKids<livrosKids.length){setMostrarKids(mostrarKids+20);return;}if(carregandoMais)return;setCarregandoMais(true);try{const novos=await buscarCatalogo(`topic=${encodeURIComponent("Children's Literature")}&page=${paginaKids}`);juntarLivros(novos.map(l=>({...l,categoria:'Kids',emoji:'🧸'})));setPaginaKids(paginaKids+1);setMostrarKids(mostrarKids+20);}catch(e){Alert.alert('Tung tung...','Site lento agora.');}setCarregandoMais(false);};
const acharPortugues=async livro=>{if(buscandoPT)return;setBuscandoPT(true);try{const achados=await buscarCatalogo(`languages=pt&search=${encodeURIComponent(livro.autor.split(' ').slice(-1)[0])}`),emPT=achados.filter(l=>l.idioma==='PT'&&l.id!==livro.id);if(emPT.length){juntarLivros(emPT);setSelecionado(emPT[0]);falar(`Achei em português: "${emPT[0].titulo}".`,emPT[0]);}else Alert.alert('Não achei em português','Usa o botão de traduzir página na leitura.');}catch(e){Alert.alert('Tung tung...','Não consegui procurar agora.');}setBuscandoPT(false);};
const carregarPortugues=async()=>{if(carregandoMais)return;setCarregandoMais(true);try{juntarLivros(await buscarCatalogo(`languages=pt&page=${paginaPT}`));setPaginaPT(paginaPT+1);setCategoria('Português');falar('Trouxe mais livros em português.');}catch(e){falar('Site dos livros lento agora.');}setCarregandoMais(false);};
const pedirSugestao=([,cat])=>{let op=cat?todosLivros.filter(l=>l.categoria===cat):todosLivros;if(!op.length){falar('Ainda não tenho desse tipo.');return;}const novos=op.filter(l=>!historico.map(h=>h.id).includes(l.id));if(novos.length)op=novos;const e=op[Math.floor(Math.random()*op.length)];falar(`Separei "${e.titulo}". ${e.sinopse}`,e);};
const curiosidade=()=>{const lista=todosLivros.filter(l=>l.curiosidade),livro=lista[Math.floor(Math.random()*lista.length)];falar('🪵 Curiosidade: '+livro.curiosidade,livro);};
const oQueAndeiLendo=()=>{if(!historico.length){falar('Você ainda não abriu nenhum livro.');return;}const ultimos=[...new Set(historico.map(h=>h.id))].slice(-3).reverse().map(id=>todosLivros.find(l=>l.id===id)).filter(Boolean);if(!ultimos.length)return;const cats=ultimos.map(l=>l.categoria),pref=cats.sort((a,b)=>cats.filter(c=>c===b).length-cats.filter(c=>c===a).length)[0],prox=todosLivros.find(l=>l.categoria===pref&&!historico.map(h=>h.id).includes(l.id));falar(`Você leu ${ultimos.map(l=>'"'+l.titulo+'"').join(', ')}. Curte ${pref}...`,prox||ultimos[0]);};
const meConvence=()=>{const ultimo=ultimoLido();if(ultimo&&(progressos[ultimo.id]||0)>0)falar(`Você parou "${ultimo.titulo}" na página ${(progressos[ultimo.id]||0)+1}. Só mais uma.`,ultimo);else if(sequencia()>=2)falar(`🔥 ${sequencia()} dias seguidos! Não quebra hoje.`,ultimo);else falar(['Tung tung tung... sahur! Acordou pra ler?','Meu trabalho é não deixar você dormir sem ler.','Tung tung! Uma página só.','Quem lê antes de dormir, sonha mais bonito.'][Math.floor(Math.random()*4)],ultimo);};
const dividirPaginas=texto=>{const paragrafos=texto.split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').trim()).filter(Boolean),paginas=[];let atual='';for(const p of paragrafos){if((atual+'\n\n'+p).length>750&&atual){paginas.push(atual.trim());atual=p;}else atual=atual?atual+'\n\n'+p:p;}if(atual.trim())paginas.push(atual.trim());return paginas;};
const limparTexto=texto=>{let limpo=texto;const inicio=limpo.indexOf('*** START OF');if(inicio!==-1)limpo=limpo.slice(limpo.indexOf('\n',inicio)+1);const fim=limpo.indexOf('*** END OF');if(fim!==-1)limpo=limpo.slice(0,fim);return limpo.replace(/\[Illustration[^\]]*\]/gi,'').replace(/_([^_]+)_/g,'$1').trim();};
const abrirLeitura=async livro=>{tocarSom('livro');setPagina(progressos[livro.id]||0);setMostrarTraducao(false);setTraducoes({});setLendo(true);setHistorico([...historico.filter(h=>h.id!==livro.id),{id:livro.id,quando:hoje()}]);if(!livro.linkTexto){setPaginasLivro(livro.paginas);setTotais(t=>({...t,[livro.id]:livro.paginas.length}));return;}setCarregando(true);setPaginasLivro([]);try{const chave='livro:'+livro.id,salvo=await AsyncStorage.getItem(chave).catch(()=>null);let paginas;if(salvo)paginas=JSON.parse(salvo);else{const r=await fetch(livro.linkTexto);if(!r.ok)throw new Error();paginas=dividirPaginas(limparTexto(await r.text()));AsyncStorage.setItem(chave,JSON.stringify(paginas)).catch(()=>{});}setPaginasLivro(paginas);setTotais(t=>({...t,[livro.id]:paginas.length}));}catch(e){setPaginasLivro(['Não consegui carregar. Verifica a internet.']);}setCarregando(false);};
const traduzirPagina=async()=>{
  if(!paginasLivro[pagina])return;
  if(traducoes[pagina]){setMostrarTraducao(!mostrarTraducao);return;}
  setTraduzindo(true);
  try{
    const chave=`trad:${selecionado.id}:${pagina}`;
    let texto=await AsyncStorage.getItem(chave).catch(()=>null);
    if(!texto){
      const pedacos=[];let atual='';
      for(const frase of paginasLivro[pagina].split(/(?<=[.!?])\s+/)){
        if((atual+' '+frase).length>380&&atual){pedacos.push(atual);atual=frase;}
        else atual=atual?atual+' '+frase:frase;
      }
      if(atual)pedacos.push(atual);
      const traduzidos=[];
      for(const pedaco of pedacos){
        let feito=null;
        try{
          const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=pt-BR&dt=t&q='+encodeURIComponent(pedaco));
          if(r.ok){const d=await r.json();if(d&&d[0])feito=d[0].map(p=>p[0]).join('');}
        }catch(e){}
        if(!feito){
          const r2=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(pedaco)+'&langpair=en|pt-BR');
          const d2=await r2.json();
          if(d2&&d2.responseData&&d2.responseData.translatedText)feito=d2.responseData.translatedText;
        }
        if(!feito)throw new Error('nenhum tradutor respondeu');
        traduzidos.push(feito);
      }
      texto=traduzidos.join(' ');
      AsyncStorage.setItem(chave,texto).catch(()=>{});
    }
    setTraducoes(t=>({...t,[pagina]:texto}));
    setMostrarTraducao(true);
  }catch(e){
    Alert.alert('Tradutor ocupado','Os dois tradutores recusaram agora. Espera um minutinho e tenta de novo.');
  }
  setTraduzindo(false);
};
const mudarPagina=nova=>{tocarSom('livro');setPagina(nova);setMostrarTraducao(false);if(selecionado)setProgressos({...progressos,[selecionado.id]:nova});if(selecionado&&paginasLivro.length&&nova>=paginasLivro.length-1)falar(`🏆 Você terminou "${selecionado.titulo}"!`,selecionado);};
const irParaPagina=()=>{const n=parseInt(paginaDigitada,10);if(n>=1&&n<=paginasLivro.length){mudarPagina(n-1);setPaginaDigitada('');}};
const[pontos,setPontos]=useState(0),[livrosRun,setLivrosRun]=useState(0),jogo=useRef(null),faseRun=Math.floor(pontos/200)+1;
const comecarRun=()=>{jogo.current={y:0,vel:0,noChao:true,obstaculos:[],itens:[],tempo:0};setPontos(0);setLivrosRun(0);setTelaJogo('run');};
const pular=()=>{const j=jogo.current;if(j?.noChao){j.vel=-17;j.noChao=false;tocarSom('peido');}};
useEffect(()=>{if(aba!=='jogos'||telaJogo!=='run')return;const motor=setInterval(()=>{const j=jogo.current;if(!j)return;j.tempo++;const fase=Math.floor(j.tempo/1200)+1,velocidade=5.5+fase;j.vel+=1.1;j.y+=j.vel;if(j.y>=0){j.y=0;j.vel=0;j.noChao=true;}if(j.tempo%Math.max(42,78-fase*6)===0&&Math.random()>.22)j.obstaculos.push({x:LARGURA+20,...[{desenho:PEDRA,altura:36},{desenho:CACTO,altura:52},{desenho:FOGO,altura:44}][Math.floor(Math.random()*3)]});if(j.tempo%110===0)j.itens.push({x:LARGURA+20,altura:95+Math.random()*70});j.obstaculos.forEach(o=>o.x-=velocidade);j.itens.forEach(i=>i.x-=velocidade);j.obstaculos=j.obstaculos.filter(o=>o.x>-70);const xTung=lateralAberta?119:55;j.itens=j.itens.filter(i=>{const pegou=Math.abs(i.x-xTung)<46&&Math.abs(i.altura-(-j.y+55))<58;if(pegou){setLivrosRun(l=>l+1);setPontos(p=>p+25);tocarSom('moeda');}return!pegou&&i.x>-70;});if(j.obstaculos.some(o=>o.x<xTung+37&&o.x+36>xTung+3&&-j.y<o.altura-10)){tocarSom('tropeco');setPontos(p=>{setRecorde(r=>Math.max(r,p));return p;});setTelaJogo('runFim');return;}if(j.tempo%6===0)setPontos(p=>p+1);setTick(t=>t+1);},30);return()=>clearInterval(motor);},[aba,telaJogo,lateralAberta]);
const[cartas,setCartas]=useState([]),[viradas,setViradas]=useState([]),[jogadas,setJogadas]=useState(0),[faseMemoria,setFaseMemoria]=useState(1);
const comecarMemoria=fase=>{const escolhidos=ICONES.slice(0,Math.min(8,3+fase));setCartas([...escolhidos,...escolhidos].map((desenho,i)=>({id:i,desenho,achada:false})).sort(()=>Math.random()-.5));setViradas([]);setJogadas(0);setFaseMemoria(fase);setTelaJogo('memoria');};
const virarCarta=carta=>{if(viradas.length===2||carta.achada||viradas.includes(carta.id))return;tocarSom('carta');const novas=[...viradas,carta.id];setViradas(novas);if(novas.length===2){setJogadas(j=>j+1);const[a,b]=novas.map(id=>cartas.find(c=>c.id===id));if(a.desenho===b.desenho){tocarSom('par');setCartas(cartas.map(c=>novas.includes(c.id)?{...c,achada:true}:c));setViradas([]);}else setTimeout(()=>setViradas([]),800);}};
const[caindo,setCaindo]=useState([]),[pontosC,setPontosC]=useState(0),[vidas,setVidas]=useState(3),[fasePegar,setFasePegar]=useState(1),[tungX,setTungX]=useState(LARGURA/2-40);
const tungXRef=useRef(LARGURA/2-40);
const moverTung=xTela=>{const novo=Math.max(lateralAberta?64:0,Math.min(LARGURA-80,xTela-40));tungXRef.current=novo;setTungX(novo);};
const comecarPegar=()=>{setCaindo([]);setPontosC(0);setVidas(3);setFasePegar(1);moverTung(LARGURA/2);setTelaJogo('pegar');};
const pegarItem=item=>{
  if(item.tipo==='livro'){tocarSom('plim');setPontosC(p=>{const np=p+10;if(np>=fasePegar*100){setFasePegar(f=>f+1);setVidas(v=>Math.min(5,v+1));tocarSom('ding');}return np;});}
  else{tocarSom('explosao');setVidas(v=>{if(v-1<=0)setTelaJogo('pegarFim');return v-1;});}
};
useEffect(()=>{if(aba!=='jogos'||telaJogo!=='pegar')return;const motor=setInterval(()=>setCaindo(atual=>{
  let novos=atual.map(i=>({...i,y:i.y+i.velocidade,giro:i.giro+4}));
  novos.forEach(i=>{if(i.y>470&&i.y<560&&Math.abs((i.x+38)-(tungXRef.current+40))<58&&!i.pego){i.pego=true;pegarItem(i);}});
  if(novos.some(i=>i.y>560&&i.tipo==='livro'&&!i.pego))setVidas(v=>{if(v-1<=0)setTelaJogo('pegarFim');return v-1;});
  novos=novos.filter(i=>i.y<=560&&!i.pego);
  if(Math.random()>.94-fasePegar*.012)novos.push({id:Date.now()+Math.random(),x:(lateralAberta?75:15)+Math.random()*(LARGURA-(lateralAberta?170:110)),y:-60,giro:0,velocidade:3.5+fasePegar+Math.random()*3,tipo:Math.random()>.8-fasePegar*.02?'bomba':'livro'});
  return novos;
}),30);return()=>clearInterval(motor);},[aba,telaJogo,fasePegar,lateralAberta]);
const[indice,setIndice]=useState(0),[acertos,setAcertos]=useState(0),[escolhida,setEscolhida]=useState(null),faseQuiz=Math.floor(indice/4)+1;
const comecarQuiz=()=>{setIndice(0);setAcertos(0);setEscolhida(null);setTelaJogo('quiz');};
const responderQuiz=opcao=>{if(escolhida!==null)return;setEscolhida(opcao);if(opcao===PERGUNTAS[indice].certa){setAcertos(a=>a+1);tocarSom('ding');}else{tocarSom('buzina');tremida.setValue(0);Animated.sequence([Animated.timing(tremida,{toValue:10,duration:55,useNativeDriver:true}),Animated.timing(tremida,{toValue:-10,duration:55,useNativeDriver:true}),Animated.timing(tremida,{toValue:0,duration:55,useNativeDriver:true})]).start();}setTimeout(()=>{setEscolhida(null);indice+1>=PERGUNTAS.length?setTelaJogo('quizFim'):setIndice(indice+1);},1100);};
const BotaoSom=()=>(<TouchableOpacity style={[styles.botaoSom,{borderColor:cor}]}onPress={()=>setSomLigado(!somLigado)}><Text style={styles.textoBotaoSom}>{somLigado?'🔊 Efeitos ligados':'🔇 Efeitos mutados'}</Text></TouchableOpacity>);
const PlayerMusica=()=>(<View style={[styles.player,{borderColor:cor}]}>
<View style={{flexDirection:'row',alignItems:'center'}}><Animated.View style={[styles.disco,{borderColor:cor,transform:[{rotate:giroDisco.interpolate({inputRange:[0,1],outputRange:['0deg','360deg']})}]}]}><Text style={{fontSize:30}}>{MUSICAS[indiceMusica].emoji}</Text></Animated.View>
<View style={{flex:1,marginLeft:14}}><Text style={[styles.nomeMusica,{fontFamily:fonteTipo}]}>{MUSICAS[indiceMusica].nome}</Text><Text style={styles.estadoMusica}>{musicaLigada?'🎶 Tocando agora':'⏸️ Pausado'} • {indiceMusica+1} de 3</Text>
<View style={{flexDirection:'row',marginTop:7}}>{MUSICAS.map((m,i)=>(<TouchableOpacity key={m.nome}onPress={()=>tocarMusica(i)}><View style={[styles.pontinhoMusica,i===indiceMusica&&{backgroundColor:cor,width:22}]}/></TouchableOpacity>))}</View></View></View>
<View style={styles.controlesPlayer}><TouchableOpacity style={styles.botaoPular}onPress={()=>trocarMusica(-1)}><Text style={styles.iconePular}>⏮</Text></TouchableOpacity>
<TouchableOpacity style={[styles.botaoPlay,{backgroundColor:cor}]}onPress={alternarMusica}><Text style={styles.iconePlay}>{musicaLigada?'❚❚':'▶'}</Text></TouchableOpacity>
<TouchableOpacity style={styles.botaoPular}onPress={()=>trocarMusica(1)}><Text style={styles.iconePular}>⏭</Text></TouchableOpacity></View>
<View style={{flexDirection:'row',alignItems:'center',marginTop:6}}><TouchableOpacity style={styles.botaoVolume}onPress={()=>ajustarVolumeMusica(-.1)}><Text style={[styles.textoVolume,{color:cor}]}>🔉</Text></TouchableOpacity>
<View style={[styles.trilho,{flex:1,marginTop:0,marginHorizontal:10}]}><View style={[styles.preenchimento,{width:Math.round(volumeMusica*100)+'%',backgroundColor:cor}]}/></View>
<TouchableOpacity style={styles.botaoVolume}onPress={()=>ajustarVolumeMusica(.1)}><Text style={[styles.textoVolume,{color:cor}]}>🔊</Text></TouchableOpacity>
<Text style={styles.porcentagemVolume}>{Math.round(volumeMusica*100)}%</Text></View></View>);
const ControleVolume=({titulo,valor,ajustar})=>(<View style={{marginBottom:12}}><Text style={styles.rotuloPequeno}>{titulo}: {Math.round(valor*100)}%</Text><View style={{flexDirection:'row',alignItems:'center'}}><TouchableOpacity style={styles.botaoControle}onPress={()=>ajustar(-.1)}><Text style={[styles.textoControle,{color:cor}]}>🔉 -</Text></TouchableOpacity><View style={[styles.trilho,{flex:1,marginTop:0,marginRight:10}]}><View style={[styles.preenchimento,{width:Math.round(valor*100)+'%',backgroundColor:cor}]}/></View><TouchableOpacity style={styles.botaoControle}onPress={()=>ajustar(.1)}><Text style={[styles.textoControle,{color:cor}]}>🔊 +</Text></TouchableOpacity></View></View>);
const BarraInferior=()=>{
const BotaoLateral=({icone,ativo,acao,segurar,bolinha})=>(<TouchableOpacity onPress={acao}onLongPress={segurar}style={{width:50,height:50,borderRadius:ativo?16:25,backgroundColor:ativo?cor:'#16283F',alignItems:'center',justifyContent:'center',marginBottom:12,borderWidth:1,borderColor:'#2C4A6B'}}><Text style={{fontSize:23}}>{icone}</Text>{bolinha&&<View style={{position:'absolute',bottom:1,right:1,width:14,height:14,borderRadius:7,backgroundColor:'#58D68D',borderWidth:2,borderColor:'#0A1628'}}/>}</TouchableOpacity>);
return(<>
{lateralAberta&&<View style={{position:'absolute',left:0,top:0,bottom:0,width:64,backgroundColor:'#060F1C',borderRightWidth:1,borderRightColor:'#2C4A6B',alignItems:'center',paddingTop:55,zIndex:20}}>
<BotaoLateral icone="✕"acao={()=>setLateralAberta(false)}/>
<BotaoLateral icone="🎮"ativo={aba==='jogos'}acao={()=>setAba('jogos')}/>
<View style={{width:34,height:2,backgroundColor:'#2C4A6B',borderRadius:1,marginBottom:12}}/>
<BotaoLateral icone={musicaLigada?'⏸️':'🎵'}ativo={musicaLigada}acao={alternarMusica}segurar={()=>trocarMusica(1)}bolinha={musicaLigada}/>
<BotaoLateral icone="🪵"ativo={aba==='ia'}acao={()=>setAba('ia')}/>
<View style={{flex:1}}/>
<TouchableOpacity onPress={()=>setAba('perfil')}style={{width:50,height:50,borderRadius:aba==='perfil'?16:25,backgroundColor:cor,alignItems:'center',justifyContent:'center',marginBottom:34}}><Text style={styles.letraAvatarGrande}>{(nome||'?').charAt(0).toUpperCase()}</Text></TouchableOpacity>
</View>}
{!lateralAberta&&<TouchableOpacity onPress={()=>setLateralAberta(true)}style={{position:'absolute',left:12,bottom:110,width:50,height:50,borderRadius:25,backgroundColor:cor,alignItems:'center',justifyContent:'center',zIndex:20,borderWidth:1,borderColor:'#2C4A6B'}}><Text style={{fontSize:24,color:'#0A1628',fontWeight:'bold'}}>☰</Text>{musicaLigada&&<View style={{position:'absolute',bottom:1,right:1,width:14,height:14,borderRadius:7,backgroundColor:'#58D68D',borderWidth:2,borderColor:'#0A1628'}}/>}</TouchableOpacity>}
<View style={[styles.barra,{left:lateralAberta?64:0}]}>{[['inicio','🏠','Início'],['lendo','📖','Lendo'],['kids','🧸','Kids']].map(([id,icone,texto])=>(<TouchableOpacity key={id}style={styles.aba}onPress={()=>setAba(id)}><Text style={styles.iconeAba}>{icone}</Text><Text style={[styles.textoAba,aba===id&&{color:cor,fontWeight:'bold'}]}>{texto}</Text>{id==='lendo'&&emLeitura.length>0&&<View style={[styles.aviso,{backgroundColor:cor}]}><Text style={styles.textoAviso}>{emLeitura.length}</Text></View>}{id==='kids'&&<View style={[styles.aviso,{backgroundColor:'#F39C5A'}]}><Text style={styles.textoAviso}>{livrosKids.length}</Text></View>}</TouchableOpacity>))}</View>
</>);};
const Capa=({livro,grande})=>(<View style={[grande?styles.capaGrande:styles.capa,{backgroundColor:livro.cor}]}><Text style={grande?styles.emojiGrande:styles.emoji}>{livro.emoji}</Text>{livro.capa&&<Image source={{uri:livro.capa}}style={styles.imagemCapa}resizeMode="cover"/>}{!livro.capa&&grande&&<><Text style={[styles.tituloCapa,{fontFamily:fonteTipo}]}>{livro.titulo}</Text><Text style={styles.autorCapa}>{livro.autor}</Text></>}</View>);
const BarraProgresso=({livro})=>{const pct=porcentagem(livro);if(pct===null)return null;return(<View><View style={styles.trilho}><View style={[styles.preenchimento,{width:pct+'%',backgroundColor:cor}]}/></View><Text style={styles.progressoLivro}>{terminado(livro)?'🏆 Terminado!':`📖 Página ${(progressos[livro.id]||0)+1} • ${pct}% lido`}</Text></View>);};
const CartaoLivro=({livro})=>(<TouchableOpacity style={styles.card}onPress={()=>setSelecionado(livro)}><Capa livro={livro}/><Text style={[styles.nomeLivro,{fontFamily:fonteTipo}]}numberOfLines={2}>{livro.titulo}</Text><Text style={styles.autor}>{livro.autor}</Text><Text style={[styles.categoriaLivro,{color:cor}]}>{livro.categoria} {livro.idioma==='PT'?'🇧🇷':''} {favoritos.includes(livro.id)?'❤️':''}</Text><BarraProgresso livro={livro}/></TouchableOpacity>);
const Mensagem=({mensagem,animar})=>{const entrada=useRef(new Animated.Value(animar?0:1)).current;useEffect(()=>{if(animar)Animated.timing(entrada,{toValue:1,duration:300,useNativeDriver:true}).start();},[]);const minha=mensagem.de==='voce';return(<Animated.View style={{opacity:entrada,transform:[{translateY:entrada.interpolate({inputRange:[0,1],outputRange:[12,0]})}],alignSelf:minha?'flex-end':'flex-start',backgroundColor:minha?cor:'#16283F',borderRadius:16,padding:13,marginBottom:10,maxWidth:'86%',borderWidth:minha?0:1,borderColor:'#2C4A6B'}}><Text style={{color:minha?'#0A1628':'#F5EFE0',fontSize:16,lineHeight:22}}>{mensagem.texto}</Text></Animated.View>);};
const Pontinhos=()=>{const bolinhas=[useRef(new Animated.Value(0)).current,useRef(new Animated.Value(0)).current,useRef(new Animated.Value(0)).current];useEffect(()=>{const animacoes=bolinhas.map((valor,i)=>Animated.loop(Animated.sequence([Animated.delay(i*180),Animated.timing(valor,{toValue:-7,duration:260,useNativeDriver:true}),Animated.timing(valor,{toValue:0,duration:260,useNativeDriver:true}),Animated.delay(360-i*180)])));animacoes.forEach(a=>a.start());return()=>animacoes.forEach(a=>a.stop());},[]);return(<View style={{alignSelf:'flex-start',backgroundColor:'#16283F',borderRadius:16,paddingVertical:16,paddingHorizontal:18,marginBottom:10,flexDirection:'row',borderWidth:1,borderColor:'#2C4A6B'}}>{bolinhas.map((valor,i)=>(<Animated.View key={i}style={{width:10,height:10,borderRadius:5,backgroundColor:cor,marginHorizontal:3,transform:[{translateY:valor}]}}/>))}</View>);};
const Opcoes=()=>(<View style={styles.caixaOpcoes}><Text style={styles.rotuloPequeno}>🎵 Música do app</Text><PlayerMusica/>
<View style={styles.linhaOpcoes}>{MUSICAS.map((m,i)=>(<TouchableOpacity key={m.nome}onPress={()=>tocarMusica(i)}style={[styles.botaoFonte,indiceMusica===i&&musicaLigada&&{backgroundColor:cor}]}><Text style={[styles.textoBotaoFonte,indiceMusica===i&&musicaLigada&&styles.textoAtivo]}>{m.emoji} {m.nome}</Text></TouchableOpacity>))}</View>
<Text style={styles.rotuloPequeno}>🔊 Efeitos sonoros</Text><BotaoSom/><ControleVolume titulo="Volume dos efeitos"valor={volumeEfeitos}ajustar={ajustarVolumeEfeitos}/>
<Text style={styles.rotuloPequeno}>Cor do app</Text><View style={styles.linhaOpcoes}>{cores.map(c=>(<TouchableOpacity key={c}onPress={()=>setCor(c)}><View style={[styles.bolinha,{backgroundColor:c},cor===c&&styles.bolinhaAtiva]}/></TouchableOpacity>))}</View>
<Text style={styles.rotuloPequeno}>Fonte da letra</Text><View style={styles.linhaOpcoes}>{fontes.map(([n,v])=>(<TouchableOpacity key={n}onPress={()=>setFonteTipo(v)}style={[styles.botaoFonte,fonteTipo===v&&{backgroundColor:cor}]}><Text style={[styles.textoBotaoFonte,{fontFamily:v},fonteTipo===v&&styles.textoAtivo]}>{n}</Text></TouchableOpacity>))}</View>
<Text style={styles.rotuloPequeno}>Tamanho da letra: {fonte}</Text><View style={styles.linhaOpcoes}><TouchableOpacity style={styles.botaoControle}onPress={()=>setFonte(Math.max(15,fonte-2))}><Text style={[styles.textoControle,{color:cor}]}>A-</Text></TouchableOpacity><TouchableOpacity style={styles.botaoControle}onPress={()=>setFonte(Math.min(27,fonte+2))}><Text style={[styles.textoControle,{color:cor}]}>A+</Text></TouchableOpacity><Text style={[styles.exemploFonte,{fontFamily:fonteTipo,fontSize:fonte}]}>Era uma vez...</Text></View></View>);
const SeloFase=({fase})=>(<View style={styles.seloFase}><Text style={styles.textoFase}>⭐ FASE {fase}</Text></View>);
const VoltarJogos=()=>(<TouchableOpacity onPress={()=>setTelaJogo('menu')}><Text style={[styles.voltar,{color:cor}]}>← Menu de jogos</Text></TouchableOpacity>);
const CartaoLista=({livro})=>(<TouchableOpacity style={styles.cartaoLendo}onPress={()=>setSelecionado(livro)}>{livro.capa?<Image source={{uri:livro.capa}}style={styles.capaLendo}resizeMode="cover"/>:<Text style={styles.emojiSugestao}>{livro.emoji}</Text>}<View style={{flex:1}}><Text style={[styles.tituloSugestao,{fontFamily:fonteTipo}]}>{livro.titulo}</Text><Text style={styles.motivoSugestao}>{livro.autor} • {livro.categoria}</Text><BarraProgresso livro={livro}/></View></TouchableOpacity>);
if(!dadosCarregados)return(<View style={[styles.fundo,{alignItems:'center',justifyContent:'center'}]}><Pixel desenho={TUNG_A}tamanho={8}/><Text style={{color:'#F5EFE0',fontSize:18,marginTop:15}}>Abrindo sua biblioteca...</Text></View>);
if(!entrou)return(<View style={styles.fundo}><ScrollView style={[styles.tela,{paddingLeft:20}]}bounces={false}overScrollMode="never"><View style={{alignItems:'center'}}><Pixel desenho={TUNG_A}tamanho={9}/></View><Text style={styles.tituloLogin}>Sua Biblioteca</Text><Text style={styles.subLogin}>Personalize do seu jeito para entrar</Text><Text style={styles.rotulo}>Seu nome</Text><TextInput style={styles.campo}placeholder="Ex: Breno"placeholderTextColor="#8FA8C0"value={nome}onChangeText={setNome}/><Text style={styles.rotulo}>Seu sobrenome</Text><TextInput style={styles.campo}placeholder="Ex: Santos"placeholderTextColor="#8FA8C0"value={sobrenome}onChangeText={setSobrenome}/><Opcoes/><TouchableOpacity style={[styles.botaoEntrar,{backgroundColor:cor}]}onPress={()=>nome.trim()&&setEntrou(true)}><Text style={styles.textoEntrar}>{nome.trim()?`Entrar como ${nome}`:'Digite seu nome para entrar'}</Text></TouchableOpacity></ScrollView></View>);
if(lendo&&selecionado){const total=paginasLivro.length,textoAtual=carregando?'📖 Carregando livro completo...':traduzindo?'🇧🇷 Traduzindo esta página...':mostrarTraducao&&traducoes[pagina]?traducoes[pagina]:paginasLivro[pagina];
return(<View style={styles.fundo}><ScrollView style={[styles.tela,{paddingLeft:20}]}bounces={false}overScrollMode="never"><TouchableOpacity onPress={()=>setLendo(false)}><Text style={[styles.voltar,{color:cor}]}>← Voltar</Text></TouchableOpacity><Text style={[styles.capitulo,{fontFamily:fonteTipo}]}>{selecionado.capitulo}</Text><Text style={styles.autorPagina}>{selecionado.titulo} - {selecionado.autor}</Text><View style={styles.linha}/>
<View style={styles.controles}><TouchableOpacity style={styles.botaoControle}onPress={()=>setFonte(Math.max(15,fonte-2))}><Text style={[styles.textoControle,{color:cor}]}>A-</Text></TouchableOpacity><TouchableOpacity style={styles.botaoControle}onPress={()=>setFonte(Math.min(27,fonte+2))}><Text style={[styles.textoControle,{color:cor}]}>A+</Text></TouchableOpacity>{selecionado.linkTexto&&selecionado.idioma!=='PT'&&<TouchableOpacity style={[styles.botaoTraduzir,{backgroundColor:cor}]}onPress={traduzirPagina}><Text style={styles.textoTraduzir}>{mostrarTraducao?'🇺🇸 Ver original':'🇧🇷 Traduzir página'}</Text></TouchableOpacity>}</View>
<Animated.View style={estiloPagina}>{(textoAtual||'').split('\n\n').map((estrofe,i)=>(<Text key={i}style={[styles.estrofe,{fontSize:fonte,lineHeight:fonte+16,fontFamily:fonteTipo}]}>{'     '+estrofe}</Text>))}</Animated.View>
<Text style={styles.numeroPagina}>- Página {total?pagina+1:0} de {total}{total?` • ${Math.round((pagina+1)/total*100)}%`:''} -</Text>
{total>0&&<View style={styles.trilho}><View style={[styles.preenchimento,{width:Math.round((pagina+1)/total*100)+'%',backgroundColor:cor}]}/></View>}
<View style={{flexDirection:'row',justifyContent:'center',alignItems:'center',marginTop:12}}><TextInput style={{backgroundColor:'#16283F',color:'#FFF',padding:12,borderRadius:12,width:110,textAlign:'center',borderWidth:1,borderColor:'#2C4A6B'}}placeholder="Ir pra página"placeholderTextColor="#8FA8C0"keyboardType="number-pad"value={paginaDigitada}onChangeText={setPaginaDigitada}/><TouchableOpacity style={[styles.botaoTraduzir,{backgroundColor:cor,marginLeft:10}]}onPress={irParaPagina}><Text style={styles.textoTraduzir}>Ir →</Text></TouchableOpacity></View>
<View style={styles.navegacao}><TouchableOpacity style={[styles.botaoPagina,{backgroundColor:cor},pagina===0&&styles.desligado]}onPress={()=>pagina>0&&mudarPagina(pagina-1)}><Text style={styles.textoPagina}>← Anterior</Text></TouchableOpacity><TouchableOpacity style={[styles.botaoPagina,{backgroundColor:cor},pagina>=total-1&&styles.desligado]}onPress={()=>pagina<total-1&&mudarPagina(pagina+1)}><Text style={styles.textoPagina}>Próxima →</Text></TouchableOpacity></View><View style={{height:50}}/></ScrollView></View>);}
if(selecionado){const favorito=favoritos.includes(selecionado.id),paginaSalva=progressos[selecionado.id]||0;
return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={[styles.tela,{paddingLeft:20}]}bounces={false}overScrollMode="never"><TouchableOpacity onPress={()=>setSelecionado(null)}><Text style={[styles.voltar,{color:cor}]}>← Voltar</Text></TouchableOpacity><Capa livro={selecionado}grande/><Text style={[styles.tituloLivro,{fontFamily:fonteTipo}]}>{selecionado.titulo}</Text><Text style={styles.autorGrande}>{selecionado.autor} • {selecionado.categoria} {selecionado.idioma==='PT'?'• 🇧🇷 Português':'• 🇺🇸 Traduzível'}</Text><BarraProgresso livro={selecionado}/><Text style={[styles.sinopse,{fontFamily:fonteTipo,marginTop:15}]}>{selecionado.sinopse}</Text>
{selecionado.curiosidade?<View style={styles.caixaCuriosidade}><Text style={styles.textoCuriosidade}>🪵 Tung Tung Sahur conta: {selecionado.curiosidade}</Text></View>:null}
<TouchableOpacity style={[styles.botaoLer,{backgroundColor:cor}]}onPress={()=>abrirLeitura(selecionado)}><Text style={styles.textoBotao}>{terminado(selecionado)?'🏆 Ler de novo':paginaSalva>0?`📖 Continuar da página ${paginaSalva+1}`:'📖 Começar a ler'}</Text></TouchableOpacity>
{selecionado.idioma!=='PT'&&<TouchableOpacity style={[styles.botaoFav,{borderColor:cor}]}onPress={()=>acharPortugues(selecionado)}><Text style={styles.textoFav}>{buscandoPT?'⏳ Procurando em português...':'🇧🇷 Achar versão em português'}</Text></TouchableOpacity>}
{paginaSalva>0&&<TouchableOpacity style={styles.botaoFav}onPress={()=>setProgressos({...progressos,[selecionado.id]:0})}><Text style={styles.textoFav}>↩️ Recomeçar do início</Text></TouchableOpacity>}
<TouchableOpacity style={styles.botaoFav}onPress={()=>setFavoritos(favorito?favoritos.filter(id=>id!==selecionado.id):[...favoritos,selecionado.id])}><Text style={styles.textoFav}>{favorito?'❤️ Na minha biblioteca':'🤍 Adicionar à biblioteca'}</Text></TouchableOpacity><View style={{height:40}}/></ScrollView></Animated.View>);}
if(aba==='jogos'){
if(telaJogo==='run'){const j=jogo.current,noite=faseRun%2===0,correndo=j.noChao&&Math.floor(j.tempo/5)%2===0;
return(<View style={styles.fundo}><TouchableOpacity style={{flex:1,backgroundColor:noite?'#0B1D33':'#7FB3D9'}}activeOpacity={1}onPress={pular}><Text style={[styles.ceu,{right:30,top:60}]}>{noite?'🌙':'☀️'}</Text>
<View style={[styles.placar,{left:lateralAberta?86:22}]}><Text style={[styles.pontos,noite&&{color:'#FFF'}]}>{pontos}</Text><SeloFase fase={faseRun}/><Text style={[styles.pontos,noite&&{color:'#FFF'}]}>📚 {livrosRun}</Text></View>
{j.itens.map((item,i)=>(<View key={'i'+i}style={[styles.coisa,{left:item.x,bottom:CHAO+80+item.altura}]}><Pixel desenho={LIVRO}tamanho={6}/></View>))}
{j.obstaculos.map((o,i)=>(<View key={'o'+i}style={[styles.coisa,{left:o.x,bottom:CHAO+80}]}><Pixel desenho={o.desenho}tamanho={7}/></View>))}
<View style={[styles.coisa,{left:lateralAberta?119:55,bottom:CHAO+80-j.y,transform:[{rotate:j.noChao?'0deg':'-14deg'}]}]}><Pixel desenho={correndo?TUNG_A:TUNG_B}tamanho={6}/></View>
<View style={[styles.chaoJogo,{backgroundColor:noite?'#1E3A2F':'#5E9463'}]}><Text style={styles.grama}>🌿 🌼 🌿 🌿 🌼 🌿 🌿 🌼 🌿</Text><Text style={[styles.dicaRun,noite&&{color:'#FFF'}]}>Toca na tela pra pular! 💨</Text></View></TouchableOpacity><BarraInferior/></View>);}
if(telaJogo==='pegar')return(<View style={styles.fundo}><View style={{flex:1,backgroundColor:'#0D1F33'}} onTouchStart={e=>moverTung(e.nativeEvent.pageX)} onTouchMove={e=>moverTung(e.nativeEvent.pageX)}><View style={[styles.placar,{left:lateralAberta?86:22}]}><Text style={[styles.pontos,{color:'#F5EFE0'}]}>{pontosC}</Text><SeloFase fase={fasePegar}/><Text style={styles.pontos}>{'❤️'.repeat(Math.max(0,vidas))}</Text></View>
<Text style={[styles.dicaRun,{top:108,color:'#F5EFE0'}]}>Arrasta o dedo pra mover • foge da bomba!</Text>
{caindo.map(item=>(<View key={item.id} pointerEvents="none" style={[styles.caindo,{left:item.x,top:item.y+90,transform:[{rotate:item.giro+'deg'}]}]}><Pixel desenho={item.tipo==='livro'?LIVRO:BOMBA}tamanho={7}/></View>))}
<View pointerEvents="none" style={{position:'absolute',bottom:95,left:tungX}}><Pixel desenho={TUNG_A}tamanho={5}/></View></View><BarraInferior/></View>);
return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={telaEstilo}bounces={false}overScrollMode="never">
{telaJogo==='menu'&&<View style={{alignItems:'center'}}><Animated.View style={{transform:[{translateY:salto}]}}><Pixel desenho={TUNG_A}tamanho={11}/></Animated.View><Text style={[styles.logo,{fontFamily:fonteTipo,textAlign:'center'}]}>🕹️ Arcade do Tung Tung</Text><View style={{width:'100%',marginTop:14}}><PlayerMusica/></View><BotaoSom/>
{[['🏃 Tung Tung Run','Corre, pula e peida 💨',comecarRun],['🃏 Jogo da Memória','Cada fase tem mais cartas',()=>comecarMemoria(1)],['📚 Pegue os Livros','Arrasta ele pros lados',comecarPegar],['🧠 Quiz da Biblioteca','3 fases de perguntas',comecarQuiz]].map(([n,d,a])=>(<TouchableOpacity key={n}style={styles.cartaoJogo}onPress={a}><Text style={[styles.nomeJogo,{color:cor}]}>{n}</Text><Text style={styles.descJogo}>{d}</Text></TouchableOpacity>))}
{recorde>0&&<Text style={styles.recorde}>🏆 Recorde da corrida: {recorde}</Text>}</View>}
{telaJogo==='runFim'&&<View style={{alignItems:'center'}}><Pixel desenho={TUNG_B}tamanho={10}/><Text style={[styles.logo,{fontFamily:fonteTipo,textAlign:'center'}]}>TROPEÇOU NA FASE {faseRun}!</Text><Text style={styles.textoCentro}>Pontos: {pontos}{'\n'}Livros: {livrosRun}{'\n'}Recorde: 🏆 {Math.max(recorde,pontos)}</Text><TouchableOpacity style={[styles.botaoLer,{backgroundColor:cor,paddingHorizontal:48,marginTop:20}]}onPress={comecarRun}><Text style={styles.textoBotao}>🔄 De novo</Text></TouchableOpacity><VoltarJogos/></View>}
{telaJogo==='memoria'&&<View><VoltarJogos/><View style={styles.linhaTitulo}><Text style={[styles.logo,{fontFamily:fonteTipo}]}>🃏 Memória</Text><SeloFase fase={faseMemoria}/></View><Text style={[styles.textoCentro,{marginBottom:16}]}>Jogadas: {jogadas} • {cartas.length/2} pares</Text>
<View style={styles.grade}>{cartas.map(carta=>{const aberta=carta.achada||viradas.includes(carta.id);return(<TouchableOpacity key={carta.id}style={[styles.carta,aberta&&styles.cartaAberta,{width:cartas.length>12?'22%':'30%'}]}onPress={()=>virarCarta(carta)}>{aberta?<Pixel desenho={carta.desenho}tamanho={5}/>:<Pixel desenho={TUNG_A}tamanho={3}/>}</TouchableOpacity>);})}</View>
{cartas.length>0&&cartas.every(c=>c.achada)&&<View style={{alignItems:'center'}}><Text style={styles.recorde}>🏆 Fase {faseMemoria} completa em {jogadas} jogadas!</Text><TouchableOpacity style={[styles.botaoLer,{backgroundColor:cor,paddingHorizontal:48,marginTop:15}]}onPress={()=>comecarMemoria(faseMemoria+1)}><Text style={styles.textoBotao}>⭐ Fase {faseMemoria+1} →</Text></TouchableOpacity></View>}</View>}
{telaJogo==='pegarFim'&&<View style={{alignItems:'center'}}><Pixel desenho={BOMBA}tamanho={10}/><Text style={[styles.logo,{fontFamily:fonteTipo,textAlign:'center'}]}>FIM NA FASE {fasePegar}</Text><Text style={styles.textoCentro}>Você fez {pontosC} pontos!</Text><TouchableOpacity style={[styles.botaoLer,{backgroundColor:cor,paddingHorizontal:48,marginTop:20}]}onPress={comecarPegar}><Text style={styles.textoBotao}>🔄 De novo</Text></TouchableOpacity><VoltarJogos/></View>}
{telaJogo==='quizFim'&&<View style={{alignItems:'center'}}><Animated.View style={{transform:[{translateY:salto}]}}><Pixel desenho={TUNG_A}tamanho={10}/></Animated.View><Text style={[styles.logo,{fontFamily:fonteTipo,textAlign:'center'}]}>{acertos>=9?'MESTRE DA BIBLIOTECA!':'TUNG TUNG ORGULHOSO!'}</Text><Text style={styles.textoCentro}>Você acertou {acertos} de {PERGUNTAS.length}</Text><TouchableOpacity style={[styles.botaoLer,{backgroundColor:cor,paddingHorizontal:48,marginTop:20}]}onPress={comecarQuiz}><Text style={styles.textoBotao}>🔄 De novo</Text></TouchableOpacity><VoltarJogos/></View>}
{telaJogo==='quiz'&&<View><VoltarJogos/><View style={styles.linhaTitulo}><Text style={styles.textoCentro}>Pergunta {(indice%4)+1}/4 • ✅ {acertos}</Text><SeloFase fase={faseQuiz}/></View><View style={{alignItems:'center',marginVertical:14}}><Pixel desenho={escolhida===null?TUNG_A:TUNG_B}tamanho={6}/></View>
<Animated.View style={{transform:[{translateX:tremida}]}}><Text style={[styles.logo,{fontSize:26,marginBottom:20,textAlign:'center'}]}>{PERGUNTAS[indice].p}</Text>
{PERGUNTAS[indice].op.map((opcao,i)=>(<TouchableOpacity key={opcao}style={escolhida!==null&&i===PERGUNTAS[indice].certa?[styles.opcao,styles.opcaoCerta]:escolhida===i?[styles.opcao,styles.opcaoErrada]:styles.opcao}onPress={()=>responderQuiz(i)}><Text style={styles.textoOpcao}>{opcao}</Text></TouchableOpacity>))}</Animated.View></View>}
<View style={{height:110}}/></ScrollView><BarraInferior/></Animated.View>);}
if(aba==='ia')return(<Animated.View style={[styles.fundo,estiloTela]}><KeyboardAvoidingView style={{flex:1,marginLeft:lateralAberta?64:0}}behavior={Platform.OS==='ios'?'padding':'height'}>
<View style={{paddingTop:55,paddingHorizontal:20,alignItems:'center'}}><Animated.View style={{alignItems:'center',transform:[{scale:pulso}]}}><Pixel desenho={TUNG_A}tamanho={tecladoAberto?5:8}/></Animated.View><Text style={[styles.logo,{fontFamily:fonteTipo,textAlign:'center',marginTop:8}]}>Tung Tung Sahur</Text><Text style={[styles.sub,{textAlign:'center',marginBottom:10}]}>{digitandoIA?'digitando...':tecladoAberto?'':'Conversa comigo igual gente'}</Text>
<View style={[styles.linhaOpcoes,{justifyContent:'center'}]}>{perguntasRapidas.map(p=>(<TouchableOpacity key={p}style={styles.botaoClima}onPress={()=>enviarPergunta(p)}><Text style={styles.textoClima}>{p}</Text></TouchableOpacity>))}</View></View>
<ScrollView ref={conversaRef}style={{flex:1}}contentContainerStyle={{paddingHorizontal:20,paddingTop:10,paddingBottom:10}}bounces={false}overScrollMode="never"keyboardShouldPersistTaps="handled"onContentSizeChange={()=>conversaRef.current?.scrollToEnd({animated:true})}>
{mensagens.map((m,i)=>(<Mensagem key={i}mensagem={m}animar={i>=mensagens.length-2}/>))}{digitandoIA&&<Pontinhos/>}</ScrollView>
<View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:20,paddingTop:8,paddingBottom:tecladoAberto?12:95,backgroundColor:'#0A1628'}}><TextInput style={[styles.busca,{flex:1}]}placeholder="Fala comigo..."placeholderTextColor="#8FA8C0"value={pergunta}onChangeText={setPergunta}onSubmitEditing={()=>enviarPergunta()}returnKeyType="send"/><TouchableOpacity style={[styles.botaoTraduzir,{backgroundColor:cor,marginLeft:10,paddingVertical:16},digitandoIA&&styles.desligado]}onPress={()=>enviarPergunta()}><Text style={styles.textoTraduzir}>Enviar ➤</Text></TouchableOpacity></View>
</KeyboardAvoidingView>{!tecladoAberto&&<BarraInferior/>}</Animated.View>);
if(aba==='kids')return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={telaEstilo}bounces={false}overScrollMode="never"><Text style={[styles.logo,{fontFamily:fonteTipo}]}>🧸 Biblioteca Kids</Text><Text style={styles.sub}>🌈 {livrosKids.length} livros infantis</Text><View style={[styles.caixaDias,{borderColor:'#F39C5A'}]}><Text style={styles.textoDias}>🪵 Tung Tung Sahur Kids</Text><Text style={styles.textoDiasPequeno}>Só história de criança. Inglês tem traduzir 🇧🇷</Text></View>
<View style={styles.grade}>{livrosKids.slice(0,mostrarKids).map(livro=>(<CartaoLivro key={livro.id}livro={livro}/>))}</View>
<TouchableOpacity style={[styles.botaoMais,{backgroundColor:'#F39C5A'},carregandoMais&&styles.desligado]}onPress={carregarMaisKids}><Text style={styles.textoMais}>{carregandoMais?'⏳ Buscando...':'⬇️ Mostrar mais Kids'}</Text></TouchableOpacity><View style={{height:110}}/></ScrollView><BarraInferior/></Animated.View>);
if(aba==='lendo')return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={telaEstilo}bounces={false}overScrollMode="never"><Text style={[styles.logo,{fontFamily:fonteTipo}]}>📖 Você está lendo</Text><Text style={styles.sub}>{emLeitura.length?'Toca pra continuar':'Nenhum livro começado ainda'}</Text>
{[...emLeitura].reverse().map(livro=>(<CartaoLista key={livro.id}livro={livro}/>))}
{favoritos.length>0&&<Text style={[styles.tituloSecao,{fontFamily:fonteTipo,marginTop:25}]}>❤️ Minha biblioteca</Text>}
{todosLivros.filter(l=>favoritos.includes(l.id)).map(livro=>(<CartaoLista key={livro.id}livro={livro}/>))}<View style={{height:110}}/></ScrollView><BarraInferior/></Animated.View>);
if(aba==='perfil')return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={telaEstilo}bounces={false}overScrollMode="never">
<View style={{alignItems:'center',marginBottom:10}}><View style={[styles.avatarGrande,{backgroundColor:cor}]}><Text style={styles.letraAvatarGrande}>{(nome||'?').charAt(0).toUpperCase()}</Text></View><Text style={[styles.nomePerfil,{fontFamily:fonteTipo}]}>{nome} {sobrenome}</Text><Text style={styles.sub}>Leitor da Biblioteca de {nome}</Text></View>
<View style={styles.linhaNumeros}>{[[`🔥 ${sequencia()}`,'dias seguidos'],[diasEntrados.length,'dias no app'],[emLeitura.length,'livros lendo'],[`🏆 ${todosLivros.filter(terminado).length}`,'terminados'],[`🎮 ${recorde}`,'recorde corrida']].map(([n,r])=>(<View key={r}style={styles.caixaNumero}><Text style={[styles.numeroGrande,{color:cor}]}>{n}</Text><Text style={styles.rotuloNumero}>{r}</Text></View>))}</View>
<Text style={[styles.tituloSecao,{fontFamily:fonteTipo}]}>Seu perfil</Text><Text style={styles.rotulo}>Seu nome</Text><TextInput style={styles.campo}placeholder="Ex: Breno"placeholderTextColor="#8FA8C0"value={nome}onChangeText={setNome}/>
<Text style={styles.rotulo}>Seu sobrenome</Text><TextInput style={styles.campo}placeholder="Ex: Santos"placeholderTextColor="#8FA8C0"value={sobrenome}onChangeText={setSobrenome}/>
<Text style={[styles.tituloSecao,{fontFamily:fonteTipo,marginTop:25}]}>🎨 Personalizar e som</Text><Opcoes/><View style={{height:110}}/></ScrollView><BarraInferior/></Animated.View>);
const continuar=ultimoLido();
return(<Animated.View style={[styles.fundo,estiloTela]}><ScrollView style={telaEstilo}bounces={false}overScrollMode="never">
<Text style={[styles.saudacao,{color:cor}]}>🌙 Boa leitura, {nome} {sobrenome}</Text><Text style={[styles.logo,{fontFamily:fonteTipo}]}>📚 Biblioteca de {nome}</Text><Text style={styles.sub}>{todosLivros.length} livros pra você</Text>
<View style={[styles.caixaDias,{borderColor:cor}]}><Text style={styles.textoDias}>🔥 {sequencia()} {sequencia()===1?'dia seguido':'dias seguidos'}</Text><Text style={styles.textoDiasPequeno}>{diasEntrados.length} dias no total</Text></View>
{continuar&&!terminado(continuar)&&<TouchableOpacity style={[styles.cartaoContinuar,{borderColor:cor}]}onPress={()=>{setSelecionado(continuar);abrirLeitura(continuar);}}>{continuar.capa?<Image source={{uri:continuar.capa}}style={styles.capaLendo}resizeMode="cover"/>:<Text style={styles.emojiSugestao}>{continuar.emoji}</Text>}<View style={{flex:1}}><Text style={[styles.rotuloContinuar,{color:cor}]}>▶️ CONTINUAR DE ONDE PAROU</Text><Text style={[styles.tituloSugestao,{fontFamily:fonteTipo}]}>{continuar.titulo}</Text><Text style={styles.motivoSugestao}>{continuar.autor}</Text><BarraProgresso livro={continuar}/></View></TouchableOpacity>}
<TextInput style={styles.busca}placeholder="Buscar livro ou autor..."placeholderTextColor="#8FA8C0"value={busca}onChangeText={setBusca}/>
<View style={styles.caixaIA}><View style={{flexDirection:'row',alignItems:'center'}}><Pixel desenho={TUNG_A}tamanho={3.2}/><Text style={[styles.tituloIA,{marginLeft:12}]}>Tung Tung Sahur</Text></View>
<Text style={styles.textoIA}>{falaTung||`Opa, ${nome}! Tava te esperando. Como você tá hoje?`}</Text>
<View style={styles.linhaOpcoes}>{climas.map(clima=>(<TouchableOpacity key={clima[0]}style={styles.botaoClima}onPress={()=>pedirSugestao(clima)}><Text style={styles.textoClima}>{clima[0]}</Text></TouchableOpacity>))}</View>
<View style={styles.linhaOpcoes}>{[['💡 Curiosidade',curiosidade],['👀 O que andei lendo',oQueAndeiLendo],['🥁 Me convence',meConvence],['🎮 Jogar',()=>setAba('jogos')],['💬 Conversar',()=>setAba('ia')]].map(([n,a])=>(<TouchableOpacity key={n}style={[styles.botaoTung,{backgroundColor:cor}]}onPress={a}><Text style={styles.textoTung}>{n}</Text></TouchableOpacity>))}</View>
{sugestao&&<TouchableOpacity style={[styles.cartaoSugestao,{borderColor:cor}]}onPress={()=>setSelecionado(sugestao)}>{sugestao.capa?<Image source={{uri:sugestao.capa}}style={styles.capaSugestao}resizeMode="cover"/>:<Text style={styles.emojiSugestao}>{sugestao.emoji}</Text>}<View style={{flex:1}}><Text style={[styles.tituloSugestao,{fontFamily:fonteTipo}]}>{sugestao.titulo}</Text><Text style={styles.motivoSugestao}>{sugestao.autor} • {sugestao.categoria}</Text><Text style={[styles.abrirSugestao,{color:cor}]}>Toca pra abrir →</Text></View></TouchableOpacity>}</View>
{!busca&&<View><Text style={[styles.tituloSecao,{fontFamily:fonteTipo,marginTop:10}]}>👑 Rei de Amarelo e os livros do Chambers</Text><View style={styles.grade}>{livrosRei.map(livro=>(<CartaoLivro key={livro.id}livro={livro}/>))}</View>
<Text style={[styles.tituloSecao,{fontFamily:fonteTipo}]}>🇧🇷 Brasil, Ubaitaba e identidade indígena</Text><View style={styles.grade}>{livrosBrasil.map(livro=>(<CartaoLivro key={livro.id}livro={livro}/>))}</View></View>}
<ScrollView horizontal showsHorizontalScrollIndicator={false}style={styles.categorias}bounces={false}>{categorias.map(cat=>(<TouchableOpacity key={cat}onPress={()=>{setCategoria(cat);setBusca('');setMostrarQuantos(32);}}style={[styles.botaoCat,categoria===cat&&!busca&&{backgroundColor:cor}]}><Text style={categoria===cat&&!busca?styles.textoAtivo:styles.textoCat}>{cat}</Text></TouchableOpacity>))}</ScrollView>
<Text style={[styles.tituloSecao,{fontFamily:fonteTipo}]}>{busca.trim()?`🔍 Resultados para "${busca.trim()}"`:'Para você continuar'}</Text>
<View style={styles.grade}>{filtrados.slice(0,mostrarQuantos).map(livro=>(<CartaoLivro key={livro.id}livro={livro}/>))}</View>
<TouchableOpacity style={[styles.botaoMais,{backgroundColor:cor},carregandoMais&&styles.desligado]}onPress={carregarMais}><Text style={styles.textoMais}>{carregandoMais?'⏳ Buscando...':'⬇️ Mostrar mais livros'}</Text></TouchableOpacity>
<TouchableOpacity style={[styles.botaoMais,{backgroundColor:'#1E8449',marginTop:12},carregandoMais&&styles.desligado]}onPress={carregarPortugues}><Text style={styles.textoMais}>{carregandoMais?'⏳ Buscando...':'🇧🇷 Trazer mais em português'}</Text></TouchableOpacity>
<View style={{height:110}}/></ScrollView><BarraInferior/></Animated.View>);
}
const styles=StyleSheet.create({
fundo:{flex:1,backgroundColor:'#0A1628'},tela:{flex:1,backgroundColor:'#0A1628',padding:20,paddingTop:55,paddingLeft:84},
botaoSom:{backgroundColor:'#16283F',paddingVertical:9,paddingHorizontal:14,borderRadius:20,borderWidth:1,alignSelf:'flex-start',marginBottom:8},textoBotaoSom:{color:'#F5EFE0',fontWeight:'bold',fontSize:14},
player:{backgroundColor:'#0A1628',borderRadius:20,padding:18,borderWidth:2,marginBottom:14,width:'100%'},disco:{width:68,height:68,borderRadius:34,backgroundColor:'#16283F',borderWidth:2,alignItems:'center',justifyContent:'center'},
nomeMusica:{color:'#F5EFE0',fontSize:20,fontWeight:'bold'},estadoMusica:{color:'#8FA8C0',marginTop:4,fontSize:14},pontinhoMusica:{width:9,height:9,borderRadius:5,backgroundColor:'#2C4A6B',marginRight:7},
controlesPlayer:{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:18,marginBottom:10},botaoPlay:{width:74,height:74,borderRadius:37,alignItems:'center',justifyContent:'center',marginHorizontal:22},iconePlay:{color:'#0A1628',fontSize:28,fontWeight:'bold'},
botaoPular:{width:54,height:54,borderRadius:27,backgroundColor:'#16283F',borderWidth:1,borderColor:'#2C4A6B',alignItems:'center',justifyContent:'center'},iconePular:{color:'#F5EFE0',fontSize:22},
botaoVolume:{padding:6},textoVolume:{fontSize:20},porcentagemVolume:{color:'#8FA8C0',fontWeight:'bold',width:44,textAlign:'right'},
barra:{position:'absolute',left:64,right:0,bottom:0,flexDirection:'row',backgroundColor:'#0D1F33',borderTopWidth:1,borderTopColor:'#2C4A6B',paddingTop:10,paddingBottom:28},aba:{flex:1,alignItems:'center',justifyContent:'center'},iconeAba:{fontSize:24},textoAba:{color:'#8FA8C0',fontSize:12,marginTop:3},
aviso:{position:'absolute',top:-4,right:'15%',minWidth:20,height:20,borderRadius:10,alignItems:'center',justifyContent:'center',paddingHorizontal:5},textoAviso:{color:'#0A1628',fontSize:12,fontWeight:'bold'},
avatarAba:{width:30,height:30,borderRadius:15,alignItems:'center',justifyContent:'center'},letraAvatar:{color:'#0A1628',fontWeight:'bold',fontSize:16},
avatarGrande:{width:95,height:95,borderRadius:48,alignItems:'center',justifyContent:'center',marginBottom:14},letraAvatarGrande:{color:'#0A1628',fontWeight:'bold',fontSize:44},nomePerfil:{fontSize:27,fontWeight:'bold',color:'#F5EFE0'},
linhaNumeros:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginBottom:25},caixaNumero:{width:'48%',backgroundColor:'#16283F',borderRadius:15,padding:16,marginBottom:12,alignItems:'center',borderWidth:1,borderColor:'#2C4A6B'},numeroGrande:{fontSize:24,fontWeight:'bold'},rotuloNumero:{color:'#8FA8C0',marginTop:4},
cartaoLendo:{flexDirection:'row',alignItems:'center',backgroundColor:'#16283F',borderRadius:15,padding:14,marginBottom:12,borderWidth:1,borderColor:'#2C4A6B'},cartaoContinuar:{flexDirection:'row',alignItems:'center',backgroundColor:'#16283F',borderRadius:15,padding:14,marginBottom:15,borderWidth:2},rotuloContinuar:{fontWeight:'bold',fontSize:13,marginBottom:5},
trilho:{height:8,backgroundColor:'#0A1628',borderRadius:4,marginTop:8,overflow:'hidden'},preenchimento:{height:8,borderRadius:4},capaLendo:{width:62,height:93,borderRadius:8,marginRight:14},
caixaDias:{backgroundColor:'#16283F',borderRadius:15,padding:16,marginBottom:15,borderWidth:2},textoDias:{color:'#F5EFE0',fontSize:20,fontWeight:'bold'},textoDiasPequeno:{color:'#8FA8C0',marginTop:4},
caixaIA:{backgroundColor:'#16283F',borderRadius:15,padding:16,marginTop:18,marginBottom:12,borderWidth:1,borderColor:'#2C4A6B'},tituloIA:{color:'#F5EFE0',fontSize:20,fontWeight:'bold'},textoIA:{color:'#D6E4F2',fontSize:16,marginVertical:10,lineHeight:23},
botaoClima:{backgroundColor:'#0A1628',paddingVertical:10,paddingHorizontal:14,borderRadius:20,marginRight:8,marginBottom:8,borderWidth:1,borderColor:'#2C4A6B'},textoClima:{color:'#F5EFE0',fontWeight:'600'},
botaoTung:{paddingVertical:11,paddingHorizontal:14,borderRadius:20,marginRight:8,marginBottom:8,alignSelf:'flex-start'},textoTung:{color:'#0A1628',fontWeight:'bold'},
botaoMais:{padding:19,borderRadius:15,alignItems:'center',marginTop:5},textoMais:{color:'#0A1628',fontSize:18,fontWeight:'bold'},
cartaoSugestao:{flexDirection:'row',alignItems:'center',backgroundColor:'#0A1628',borderRadius:12,padding:14,marginTop:8,borderWidth:2},capaSugestao:{width:60,height:90,borderRadius:8,marginRight:14},emojiSugestao:{fontSize:42,marginRight:14},
tituloSugestao:{color:'#F5EFE0',fontSize:18,fontWeight:'bold'},motivoSugestao:{color:'#8FA8C0',marginTop:5},abrirSugestao:{fontWeight:'bold',marginTop:7},
caixaCuriosidade:{backgroundColor:'#16283F',borderRadius:15,padding:16,marginBottom:18,borderWidth:1,borderColor:'#2C4A6B'},textoCuriosidade:{color:'#D6E4F2',fontSize:16,lineHeight:23},
caixaOpcoes:{backgroundColor:'#16283F',borderRadius:15,padding:16,marginVertical:12,borderWidth:1,borderColor:'#2C4A6B'},rotuloPequeno:{color:'#8FA8C0',fontWeight:'bold',marginTop:12,marginBottom:9},linhaOpcoes:{flexDirection:'row',alignItems:'center',flexWrap:'wrap'},
bolinha:{width:38,height:38,borderRadius:19,marginRight:10,marginBottom:8},bolinhaAtiva:{borderWidth:3,borderColor:'#FFF'},
botaoFonte:{backgroundColor:'#0A1628',paddingVertical:10,paddingHorizontal:14,borderRadius:20,marginRight:8,marginBottom:8,borderWidth:1,borderColor:'#2C4A6B'},textoBotaoFonte:{color:'#F5EFE0',fontWeight:'600',fontSize:16},exemploFonte:{color:'#F5EFE0',marginLeft:8},
tituloLogin:{fontSize:32,fontWeight:'bold',color:'#F5EFE0',textAlign:'center',marginTop:14},subLogin:{fontSize:16,color:'#8FA8C0',marginBottom:20,textAlign:'center'},
rotulo:{color:'#F5EFE0',fontWeight:'bold',fontSize:16,marginBottom:8,marginTop:15},campo:{backgroundColor:'#16283F',color:'#FFF',padding:16,borderRadius:15,fontSize:17,borderWidth:1,borderColor:'#2C4A6B'},
botaoEntrar:{padding:19,borderRadius:15,alignItems:'center',marginTop:10,marginBottom:50},textoEntrar:{color:'#0A1628',fontSize:18,fontWeight:'bold'},
saudacao:{fontSize:17,fontWeight:'600',marginBottom:8},logo:{fontSize:30,fontWeight:'bold',color:'#F5EFE0'},sub:{fontSize:16,color:'#8FA8C0',marginBottom:20},
busca:{backgroundColor:'#16283F',color:'#FFF',padding:15,borderRadius:15,fontSize:16,borderWidth:1,borderColor:'#2C4A6B'},categorias:{marginBottom:20,marginTop:5},
botaoCat:{backgroundColor:'#16283F',paddingVertical:10,paddingHorizontal:18,borderRadius:20,marginRight:10,borderWidth:1,borderColor:'#2C4A6B'},textoCat:{color:'#F5EFE0',fontWeight:'600'},textoAtivo:{color:'#0A1628',fontWeight:'bold'},
tituloSecao:{fontSize:22,fontWeight:'bold',marginBottom:15,color:'#F5EFE0'},grade:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',paddingBottom:20},
card:{width:'46%',backgroundColor:'#16283F',borderRadius:12,padding:14,marginBottom:30,borderWidth:1,borderColor:'#2C4A6B'},
capa:{height:190,borderRadius:8,alignItems:'center',justifyContent:'center',marginBottom:10,overflow:'hidden'},capaGrande:{height:420,borderRadius:12,alignItems:'center',justifyContent:'center',marginBottom:20,padding:25,overflow:'hidden'},
imagemCapa:{position:'absolute',width:'100%',height:'100%'},emoji:{fontSize:52},emojiGrande:{fontSize:80,marginBottom:15},tituloCapa:{color:'#FFF',fontSize:26,fontWeight:'bold',textAlign:'center'},autorCapa:{color:'#FFF',fontSize:16,marginTop:10,textAlign:'center'},
nomeLivro:{fontSize:15,fontWeight:'bold',color:'#F5EFE0'},autor:{color:'#8FA8C0',marginTop:4},categoriaLivro:{fontWeight:'600',marginTop:4},progressoLivro:{color:'#8FA8C0',marginTop:4,fontSize:13},
voltar:{fontSize:18,fontWeight:'bold',marginBottom:15},tituloLivro:{fontSize:28,fontWeight:'bold',color:'#F5EFE0'},autorGrande:{fontSize:16,color:'#8FA8C0',marginVertical:10},
sinopse:{fontSize:17,lineHeight:26,marginBottom:25,color:'#D6E4F2'},botaoLer:{padding:18,borderRadius:15,alignItems:'center',marginBottom:12},textoBotao:{color:'#0A1628',fontSize:18,fontWeight:'bold'},
botaoFav:{backgroundColor:'#16283F',padding:18,borderRadius:15,alignItems:'center',marginBottom:12,borderWidth:1,borderColor:'#2C4A6B'},textoFav:{fontSize:16,fontWeight:'600',color:'#F5EFE0'},
capitulo:{fontSize:23,fontWeight:'bold',textAlign:'center',color:'#F5EFE0',marginBottom:8},autorPagina:{fontSize:14,textAlign:'center',color:'#8FA8C0',fontStyle:'italic',marginBottom:15},linha:{height:1,backgroundColor:'#2C4A6B',marginBottom:20},
controles:{flexDirection:'row',justifyContent:'center',alignItems:'center',marginBottom:25,flexWrap:'wrap'},botaoControle:{backgroundColor:'#16283F',paddingVertical:10,paddingHorizontal:16,borderRadius:20,marginRight:10,borderWidth:1,borderColor:'#2C4A6B'},textoControle:{fontWeight:'bold'},
botaoTraduzir:{paddingVertical:11,paddingHorizontal:16,borderRadius:20},textoTraduzir:{color:'#0A1628',fontWeight:'bold'},
estrofe:{textAlign:'left',color:'#F5EFE0',marginBottom:36,letterSpacing:.3},numeroPagina:{textAlign:'center',marginTop:15,color:'#8FA8C0'},
navegacao:{flexDirection:'row',justifyContent:'space-between',marginTop:25},botaoPagina:{paddingVertical:15,paddingHorizontal:22,borderRadius:15},desligado:{opacity:.3},textoPagina:{color:'#0A1628',fontWeight:'bold',fontSize:16},
textoCentro:{fontSize:18,color:'#D6E4F2',textAlign:'center',lineHeight:27},recorde:{fontSize:19,fontWeight:'bold',color:'#F4C542',marginTop:18,textAlign:'center'},
cartaoJogo:{backgroundColor:'#16283F',borderRadius:18,padding:20,width:'100%',marginTop:14,borderWidth:1,borderColor:'#2C4A6B'},nomeJogo:{fontSize:22,fontWeight:'bold'},descJogo:{fontSize:15,color:'#8FA8C0',marginTop:4},
seloFase:{backgroundColor:'#F4C542',borderRadius:20,paddingVertical:7,paddingHorizontal:16,alignSelf:'center'},textoFase:{fontWeight:'bold',color:'#5A4300',fontSize:15},
linhaTitulo:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},ceu:{position:'absolute',fontSize:48},
placar:{position:'absolute',top:55,left:22,right:22,flexDirection:'row',justifyContent:'space-between',alignItems:'center',zIndex:5},pontos:{fontSize:28,fontWeight:'bold',color:'#0A1628'},coisa:{position:'absolute'},
chaoJogo:{position:'absolute',left:0,right:0,bottom:80,height:CHAO,borderTopWidth:5,borderTopColor:'#3E6B45',paddingTop:8},grama:{fontSize:20,textAlign:'center'},
dicaRun:{position:'absolute',top:42,left:0,right:0,textAlign:'center',fontWeight:'bold',fontSize:15},
carta:{height:100,backgroundColor:'#123B63',borderRadius:16,alignItems:'center',justifyContent:'center',marginBottom:12},cartaAberta:{backgroundColor:'#F5EFE0',borderWidth:2,borderColor:'#2C4A6B'},
caindo:{position:'absolute',width:76,height:76,alignItems:'center',justifyContent:'center'},
opcao:{backgroundColor:'#16283F',borderWidth:2,borderColor:'#2C4A6B',borderRadius:16,padding:19,marginBottom:13},opcaoCerta:{backgroundColor:'#1E5631',borderColor:'#58D68D'},opcaoErrada:{backgroundColor:'#641E16',borderColor:'#EC7063'},textoOpcao:{fontSize:18,fontWeight:'bold',color:'#F5EFE0'}});
