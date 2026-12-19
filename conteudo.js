// Preencha somente os campos que quiser exibir. Use URLs completas com https://.
// Para cada galeria, adicione itens no formato { src: 'assets/aula.jpg', alt: 'Descrição da foto' }.
const perfil = {
  email: 'erickmelo0408@gmail.com',
  linkedin: '',
  whatsapp: '', // número com DDI e DDD
  github: 'https://github.com/ErickMeloo', // endereço do perfil ou nome de usuário
  repositorios: [],
  fotos: {
    faculdade: [
      {src:'assets/aula.jpg',alt:'Erick e colegas trabalhando com notebooks na UNINASSAU'},
      {src:'assets/retrato.jpg',alt:'Erick acompanhando uma atividade da faculdade'},
      {src:'assets/erick.jpg',alt:'Erick trabalhando no computador durante uma atividade de ADS'}
    ],
    tv: [], alcance: [], equipe: [], evento: [], premiacao: []
  }
};

const coresPeage = [
  ['stealth','Stealth Edition','#44454b'],
  ['storm-volt','Storm Volt','#98999b'],
  ['midnight-cobalt','Midnight Cobalt','#3563bb'],
  ['carbon-crimson','Carbon Crimson','#df3544'],
  ['titanium-white','Titanium White','#eeeeef']
];
const projetos = [
  {
    titulo:'PEAGE CARBON X1', categoria:'Front-end e identidade visual', estilo:'peage',
    resumo:'Fui um dos organizadores e desenvolvi com a equipe o site de lançamento de um tênis de corrida conceitual. Explore as cinco cores do modelo.',
    ferramentas:['HTML','CSS','JavaScript'],
    fotos:[
      {src:'assets/peage-hero-1440.png',alt:'Página do PEAGE CARBON X1 no computador'},
      {src:'assets/peage-hero-390.png',alt:'Página do PEAGE CARBON X1 no celular'}
    ],
    secoes:[
      ['O desafio','Apresentar um tênis de alto desempenho em uma página única. Queríamos que o visitante pudesse examinar o produto e comparar as cores sem perder o contexto.'],
      ['Minha participação','Fui um dos organizadores do projeto acadêmico e trabalhei com a equipe no desenvolvimento da página. O produto orientou a hierarquia das telas, da tipografia em destaque à escolha das cores.'],
      ['Da tela grande ao celular','No computador, a chamada de lançamento divide a tela com o tênis. No celular, a foto entra entre o título e a descrição para manter o produto em evidência.'],
      ['Interação','O JavaScript coordena a troca de imagens e dos detalhes de cor da página. As transições em CSS ajudam a acompanhar a mudança de uma versão para outra.']
    ],
    demo:'https://borges7guilherme.github.io/Paege/',
    repositorio:'https://github.com/borges7guilherme/Paege',
    descricaoRepo:'Código da landing page que desenvolvi em equipe com HTML, CSS e JavaScript.'
  },
  {
    titulo:'AFS Telecom', categoria:'UI/UX Design e Prototipagem', estilo:'afs',
    resumo:'Com minha equipe, desenhei no Figma um protótipo de aplicativo de telecomunicações com fluxos distintos para clientes, suporte e administração.',
    ferramentas:['Figma','UI/UX Design','Prototipagem mobile'],
    capa:{src:'assets/afs/visao-geral.webp',alt:'Visão geral do protótipo AFS Telecom com as telas de cliente, suporte e administração'},
    fotos:[
      {
        perfil:'Cliente',src:'assets/afs/cliente.webp',alt:'Telas de entrada, faturas, dispositivos conectados e abertura de chamado',
        descricao:'O fluxo começa no cadastro ou login. Depois de entrar, o cliente pode consultar faturas, gerenciar dispositivos conectados, abrir chamados e ajustar o perfil.'
      },
      {
        perfil:'Suporte',src:'assets/afs/suporte.webp',alt:'Painel com chamados por status, fila de atendimento e resposta ao cliente',
        descricao:'O painel resume os chamados por status. A equipe pode gerenciar a fila, consultar o histórico de atendimento, responder ao cliente e acessar relatórios.'
      },
      {
        perfil:'Administração',src:'assets/afs/administracao.webp',alt:'Lista de contas, detalhes do plano e cadastro de clientes',
        descricao:'A área administrativa reúne a gestão de clientes, contas e planos. Nos detalhes de cada conta, a equipe pode consultar dados de ativação, acompanhar cobranças e alterar o vencimento.'
      }
    ],
    secoes:[
      ['Arquitetura da informação','No protótipo, organizamos a navegação a partir da tarefa de cada pessoa. Para o cliente, a fatura atual aparece antes do histórico. Para o suporte, a prioridade é a fila de chamados. Para a administração, é o vínculo entre cliente, conta e plano.'],
      ['Hierarquia visual','Mantivemos a navegação na base da tela e usamos o laranja para destacar ações e seleções. Na fila de suporte, combinamos cores e rótulos para que o status de cada chamado seja legível mesmo sem distinguir as cores.']
    ]
  },
  {
    titulo:'Criando com IA', categoria:'Extensão universitária', estilo:'ia',
    resumo:'Fui um dos principais organizadores da iniciativa da UNINASSAU que levou a inteligência artificial a 52 estudantes do ensino fundamental.',
    ferramentas:['IA generativa','Engenharia de prompts'],
    fotos:[{src:'assets/criando.webp',alt:'Equipe do Criando com IA à frente da turma durante a atividade'}],
    secoes:[
      ['Da ideia à oficina','Participei do planejamento e da execução do projeto. Preparei materiais educativos e apresentei conceitos de inteligência artificial em uma linguagem voltada ao ensino fundamental.'],
      ['Imagens e música','Demonstrei como transformar uma ideia em uma instrução escrita para gerar imagens e músicas. Esses exemplos deram à turma uma forma concreta de entender o que é um prompt.'],
      ['Alcance','A oficina reuniu 52 estudantes do ensino fundamental.']
    ]
  },
  {
    titulo:'Sistema de Cadastro de Alunos', categoria:'Aplicação desktop acadêmica', estilo:'dados',
    resumo:'Desenvolvi uma aplicação em Python para cadastrar, consultar, atualizar e excluir registros de estudantes.',
    ferramentas:['Python','PostgreSQL','psycopg2','CustomTkinter','Visual Studio Code'],
    fotos:[],
    secoes:[
      ['Objetivo','Reunir a gestão dos registros de alunos em uma interface gráfica conectada a um banco de dados relacional.'],
      ['Integração','Construí a interface com CustomTkinter. No código Python, usei a biblioteca psycopg2 para executar as operações no PostgreSQL.'],
      ['Aprendizado','Pratiquei as quatro operações CRUD e a organização dos dados entre a interface gráfica e o banco relacional.']
    ]
  },
  {
    titulo:'Master Banking', categoria:'Conceito de UI/UX', estilo:'bank',
    resumo:'Criei a identidade visual e as primeiras telas do Master Banking. Com auxílio de IA, ampliei o conceito para explorar Pix, pagamentos, cartões e finanças.',
    ferramentas:['Identidade visual','UI/UX Design','Design mobile'],
    capa:{src:'assets/master-banking/visao-geral.webp',alt:'Visão geral do Master Banking em vinho e branco, com telas de boas-vindas, conta, Pix e cartões'},
    fotos:[
      {
        perfil:'Acesso e conta',src:'assets/master-banking/acesso.webp',alt:'Boas-vindas, login e página inicial com saldo, atalhos e últimos lançamentos',
        descricao:'Na tela de boas-vindas, o botão branco dá destaque ao acesso à conta. Depois do login, o saldo e os atalhos aparecem antes dos últimos lançamentos.'
      },
      {
        perfil:'Pix e pagamentos',src:'assets/master-banking/pix.webp',alt:'Área Pix, revisão do valor e do destinatário e confirmação simulada',
        descricao:'A sequência mostra uma transferência por Pix. O valor e o destinatário ganham destaque na revisão e voltam a aparecer na confirmação simulada.'
      },
      {
        perfil:'Cartões e finanças',src:'assets/master-banking/cartoes.webp',alt:'Cartão digital e limite disponível, extrato por data e gráfico de gastos por categoria',
        descricao:'A tela do cartão destaca o limite disponível e o acesso à fatura. O extrato organiza as movimentações por data, e a visão financeira reúne gastos por categoria e a meta de reserva.'
      }
    ],
    secoes:[
      ['Do desenho original às novas telas','Neste projeto acadêmico, desenhei o logotipo e planejei as telas de boas-vindas, login e início. Mantive o vinho e o branco na expansão criada com auxílio de IA. As telas ilustram a navegação de um aplicativo bancário conceitual, sem transações reais.']
    ]
  },
  {
    titulo:'VISION+', categoria:'Conceito acadêmico de tecnologia assistiva', estilo:'vision', lab:true,
    resumo:'Como orientar alguém sobre um obstáculo sem exigir que olhe para uma tela? O VISION+ propõe conectar óculos inteligentes a um aplicativo para guiar pessoas com deficiência visual por áudio.',
    ferramentas:['Acessibilidade','Design de produto'],
    fotos:[
      {src:'assets/vision.webp',alt:'Conceito dos óculos VISION+ com sensores, áudio nas hastes e lentes fotocromáticas'},
      {src:'assets/app-vision.webp',alt:'Proposta do aplicativo com comandos de voz, leitura, navegação e reconhecimento de objetos'}
    ],
    secoes:[
      ['Dos sensores ao áudio','Os sensores captariam informações do ambiente e o fone integrado à haste transmitiria orientações por áudio. As lentes fotocromáticas se ajustariam à luz.'],
      ['Interface por voz','A proposta prevê comandos para explorar o ambiente, ler textos e localizar objetos. O aplicativo permitiria escolher uma tarefa e receber instruções sem depender da leitura visual.'],
      ['Etapa do projeto','Os materiais ilustram um conceito acadêmico de tecnologia assistiva. O VISION+ não é um produto comercial.']
    ]
  }
];
const operacoes = [
  ['Cadastrar','INSERT','Adiciona um novo registro de estudante ao banco.'],
  ['Consultar','SELECT','Lê os registros para exibi-los na interface.'],
  ['Atualizar','UPDATE','Altera as informações do registro escolhido.'],
  ['Excluir','DELETE','Remove o registro selecionado do banco.']
];
const conhecimentos = [
  ['PanelsTopLeft','Front-end',['HTML5','CSS3','JavaScript']],
  ['Code2','Programação',['Python','CustomTkinter','CRUD']],
  ['Database','Banco de dados',['PostgreSQL','SQL','psycopg2']],
  ['PenTool','Design e prototipagem',['Figma','Canva Pro','Inkscape']],
  ['Laptop','Desenvolvimento',['GitHub','Visual Studio Code']],
  ['BrainCircuit','Inteligência artificial',['IA generativa','Engenharia de prompts']],
  ['Cpu','Infraestrutura de TI',['Hardware','ERP','Sistemas corporativos']]
];
