/*
  ============================================================
  DADOS DO PORTFÓLIO
  ------------------------------------------------------------
  Este é o único arquivo que você precisa editar para mudar
  textos, habilidades, experiência e projetos do site.

  Para ADICIONAR UM PROJETO: copie um bloco { ... } dentro de
  "projetos", cole no fim da lista e troque os valores.
  - id: só letras minúsculas, números e hífens (vira o link #projeto-<id>)
  - imagem: caminho de uma imagem em assets/projetos/ (ou null para placeholder)
  - gif: caminho de um GIF em assets/projetos/ (ou null para placeholder)
  - publicado: false esconde o projeto do site sem apagar
  - status: texto do selo no card (ex.: "Em atualização"); use null para tirar
  ============================================================
*/
window.PORTFOLIO = {
  perfil: {
    nome: "Leonardo O. I. da Fonseca",
    cargo: "Desenvolvedor BackEnd",
    titulo: "Desenvolvedor BackEnd Júnior, focado em ASP.NET, C# e Banco de Dados",
    bio: [
      "Formado em Análise e Desenvolvimento de Sistemas pela FIAP. Gosto da parte do sistema que ninguém vê: regras de negócio, APIs e um banco de dados bem modelado.",
      "Hoje meu foco é o ecossistema .NET, construindo APIs com ASP.NET e C# e persistindo dados em bancos relacionais. Aqui você encontra os projetos que estou desenvolvendo e evoluindo."
    ],
    foto: "assets/projetos/foto-perfil.jpg",
    local: "Santo André, SP",
    email: "leonardoiafrate01@gmail.com",
    linkedin: "https://www.linkedin.com/in/leonardo-oliveira-iafrate-da-fonseca-238558311",
    github: "https://github.com/LeonardoIafrate",
    curriculo: "assets/curriculo.pdf"
  },

  habilidades: [
    { grupo: "Linguagens", itens: ["C#", "Python", "SQL", "TypeScript (fundamentos)", "Java (fundamentos)"], destaque: "C#" },
    { grupo: "Back-end", itens: ["ASP.NET Core", "FastAPI", "APIs REST", "JWT e controle de acesso", "Entity Framework Core", "SQLAlchemy"], destaque: "ASP.NET Core" },
    { grupo: "Banco de dados", itens: ["SQL Server", "SQLite", "Oracle SQL", "Modelagem relacional", "Migrations (EF Core e Alembic)"] },
    { grupo: "Testes e entrega", itens: ["xUnit", "pytest", "Docker e Docker Compose", "GitHub Actions"] },
    { grupo: "Front-end", itens: ["React", "Vite"] },
    { grupo: "Ferramentas", itens: ["Git e GitHub", "Visual Studio", "VS Code"] },
    { grupo: "Idiomas", itens: ["Inglês avançado", "Espanhol intermediário"] }
  ],

  experiencia: [
    {
      cargo: "Analista de Suporte (estágio)",
      empresa: "Grupo Data",
      periodo: "mar/2025 a dez/2025",
      descricao: "Atendimento de chamados N1 e investigação de incidentes N2 junto a fornecedores, documentação de processos e apoio às equipes técnicas na resolução de incidentes."
    }
  ],

  formacao: [
    { curso: "Tecnólogo em Análise e Desenvolvimento de Sistemas", instituicao: "FIAP Paulista", periodo: "fev/2024 a dez/2025" },
    { curso: "Foundational C# with Microsoft", instituicao: "Certificação", periodo: "Concluída" }
  ],

  projetos: [
    {
      id: "libcore",
      publicado: true,
      status: null,
      titulo: "LibCore: Livraria Online",
      resumo: "API REST em ASP.NET Core para uma livraria online: catálogo, estoque, usuários, endereços e pedidos, com autenticação JWT, testes com SQL Server real e front-end em React.",
      stack: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "SQL Server", "JWT", "xUnit", "Testcontainers", "Docker", "GitHub Actions", "React + TypeScript"],
      github: "https://github.com/LeonardoIafrate/LibCore",
      demo: null,
      imagem: "assets/projetos/inicial-libcore.png",
      problema: "Uma livraria online precisa manter catálogo, estoque e pedidos consistentes, mesmo com várias compras acontecendo ao mesmo tempo. A LibCore é uma API em camadas (Controllers, Services, Repositories) que calcula preços e totais no servidor, protege o estoque contra concorrência e separa o que é público, o que é do cliente e o que é do administrador.",
      demos: [
        { titulo: "Catálogo da loja", gif: "assets/projetos/libcore-catalogo.gif", texto: "Listagem paginada de livros com filtros por nome, autor, categoria, editora e faixa de preço." },
        { titulo: "Carrinho e checkout", gif: "assets/projetos/compra.gif", texto: "O cliente escolhe livros e quantidades, seleciona o endereço de entrega e finaliza o pedido; o total é calculado pela API." },
        { titulo: "Adição de Endereço", gif: "assets/projetos/adicionando-endereco.gif", texto: "Cadastro de Endereço com busca de CEP, ao adicionar o CEP os campos relacionados são preenchidos pela api ViaCEP." },
        { titulo: "Painel do admin: livros", gif: "assets/projetos/pagina-admin-livros.gif", texto: "O administrador pode adicionar um novo livro ou editar um existente pela página do administrador." },
        { titulo: "Painel do admin: pedidos", gif: "assets/projetos/pagina-admin-pedidos.gif", texto: "O administrador controla o status do pedido (Pendente, Pago, Enviado, Entregue e Cancelado) pela página do administrador." }
      ],
      diagrama: "assets/projetos/diagrama.png", // ex.: "assets/projetos/livraria-der.png"
      tabelas: ["Usuario", "Endereco", "Livro", "Autor", "Categoria", "Editora", "LivroAutor", "LivroCategoria", "LivroImagem", "Estoque", "Pedido", "ItemPedido"],
      endpoints: [
        { metodo: "POST", rota: "/api/auth/login", descricao: "Login que devolve o token JWT (com limite de requisições por IP)" },
        { metodo: "POST", rota: "/api/usuarios", descricao: "Cadastro de cliente, com validação de CPF e data de nascimento" },
        { metodo: "GET", rota: "/api/livros?nome=&autorId=&precoMin=&pagina=", descricao: "Catálogo paginado com filtros (público)" },
        { metodo: "POST", rota: "/api/livros", descricao: "Cadastra um livro (Admin)" },
        { metodo: "PUT", rota: "/api/livros/{id}/imagem", descricao: "Envia a capa do livro: JPEG, PNG ou WebP até 2 MB (Admin)" },
        { metodo: "POST", rota: "/api/pedidos", descricao: "Cria um pedido, calcula o total e baixa o estoque" },
        { metodo: "GET", rota: "/api/pedidos/meus-pedidos", descricao: "Pedidos do usuário autenticado" },
        { metodo: "PATCH", rota: "/api/pedidos/{id}/cancelar", descricao: "Cancela um pedido do próprio usuário" },
        { metodo: "PATCH", rota: "/api/pedidos/{id}/status", descricao: "Avança o status: Pendente, Pago, Enviado, Entregue ou Cancelado (Admin)" },
        { metodo: "GET", rota: "/health/ready", descricao: "Health check da API e do banco" }
      ],
      aprendizados: [
        "Arquitetura em camadas com DTOs e mappers, e exceções de negócio convertidas em respostas ProblemDetails por um handler global.",
        "Concorrência no estoque: RowVersion e check constraint no SQL Server impedem vender mais do que existe em compras simultâneas.",
        "Modelagem com EF Core e migrations: relações muitos-para-muitos, índice único filtrado (um endereço principal por usuário) e endereço de entrega copiado para o pedido.",
        "Segurança: JWT com perfis Admin e Cliente, bloqueio de 15 minutos após 5 senhas erradas, rate limiting no login e tokens de usuários desativados invalidados na hora.",
        "Testes de unidade com NSubstitute e de integração com Testcontainers rodando um SQL Server real, executados no GitHub Actions.",
        "Docker Compose subindo API, banco e front-end em React com um único comando."
      ]
    },
    {
      id: "conversor-moedas",
      publicado: true,
      status: null,
      titulo: "Conversor de Moedas em Tempo Real",
      resumo: "API em ASP.NET Core que integra a AwesomeAPI, guarda o histórico de cotações em SQLite e continua respondendo quando a API externa cai, consumida por um front-end em React.",
      stack: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "SQLite", "IMemoryCache", "HttpClient", "React", "Vite", "Axios"],
      github: "https://github.com/LeonardoIafrate/Conversor-de-Moedas",
      demo: null,
      imagem: "assets/projetos/conversor-card.png",
      problema: "Quem viaja ou compra no exterior precisa saber quanto vai pagar na hora, mas depender direto de uma API pública gratuita é frágil: ela limita requisições e pode ficar fora do ar. A API intermedia a AwesomeAPI com camadas de cache, uma trava que pausa as chamadas quando recebe HTTP 429 e reservas em memória e no banco. Assim o front-end, que só conversa com a API própria, continua mostrando cotações mesmo sem internet.",
      demos: [
        { titulo: "Conversão ao vivo", gif: "assets/projetos/conversor-conversao.gif", texto: "O valor é recalculado a cada tecla, com a variação do dia e o histórico dos últimos 15 dias vindos da API." },
        { titulo: "Funcionando sem internet", gif: "assets/projetos/conversor-fallback.gif", texto: "Com a rede desativada, a API registra a falha ao consultar a AwesomeAPI e responde com o último resultado bom; a tela continua com todas as cotações." }
      ],
      diagrama: "assets/projetos/conversor-diagrama.png",
      tabelas: ["Cotacao"],
      endpoints: [
        { metodo: "GET", rota: "/api/cotacoes?moedas=USD,EUR,BTC", descricao: "Última cotação de várias moedas em BRL, com variação do dia (até 20 moedas)" },
        { metodo: "GET", rota: "/api/cotacoes/{origem}/{destino}", descricao: "Última cotação de um par de moedas" },
        { metodo: "GET", rota: "/api/cotacoes/converter?de=&para=&valor=", descricao: "Converte um valor entre duas moedas" },
        { metodo: "GET", rota: "/api/cotacoes/{origem}/{destino}/historico?dias=", descricao: "Histórico diário do par (1 a 30 dias)" }
      ],
      aprendizados: [
        "Arquitetura em camadas (Controller, Service, Repository e Client) com interfaces, DTOs e mappers, registrada por injeção de dependência.",
        "Integração com API externa via HttpClient tipado, tratando timeout, JSON inválido e o limite de requisições (HTTP 429).",
        "Resiliência: cache em memória, trava de 2 minutos após 429, reserva do último resultado bom e fallback para o banco.",
        "Persistência com EF Core e SQLite: IEntityTypeConfiguration, decimal(18,8) para criptomoedas, índice por par de moedas e data, e migrations.",
        "Validação de entrada no controller (códigos de moeda, valor e período) com respostas 400 e 404.",
        "CORS e variável de ambiente (VITE_API_URL) para conectar o front-end React à API."
      ]
    },
    {
      id: "wattcheck",
      publicado: true,
      status: null,
      titulo: "WattCheck: Consumo de Energia Residencial",
      resumo: "API REST em FastAPI que calcula quanto cada aparelho da casa custa por mês com a tarifa real da distribuidora, com login JWT, família com convites e front-end em React.",
      stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "SQLite", "Pydantic", "JWT", "bcrypt", "pytest", "React + TypeScript", "Vite", "TanStack Query", "Docker", "GitHub Actions"],
      github: "https://github.com/LeonardoIafrate/wattcheck-api",
      demo: null,
      imagem: "assets/projetos/wattcheck-card.png",
      problema: "É difícil saber quais aparelhos pesam mais na conta de luz, e o preço do kWh muda com a distribuidora e com a bandeira do mês. O WattCheck calcula o consumo e o custo de cada eletrodoméstico a partir da potência e das horas de uso, com a tarifa da distribuidora de cada casa (dados da ANEEL), e compara a estimativa com a conta de luz que chegou. Quem mora junto entra na casa por convite e vê os mesmos aparelhos, mas nunca os dados pessoais dos outros. Nasceu como trabalho da FIAP com Oracle e foi refeito do zero.",
      demos: [
        { titulo: "Painel da casa", gif: "assets/projetos/painel-wattcheck.gif", texto: "Conta estimada do mês e o peso de cada aparelho. Trocar a bandeira tarifária recalcula tudo na hora, e a busca e a ordenação são feitas pela API." },
        { titulo: "Cadastro de aparelho", gif: "assets/projetos/cadastro-aparelho.gif", texto: "Nome, marca, modelo, selo de eficiência, potência e horas de uso. O custo mensal aparece assim que o aparelho entra na lista." },
        { titulo: "Cadastro da casa", gif: "assets/projetos/cadastro-casa.gif", texto: "Ao escolher o estado, a lista mostra só as distribuidoras que atendem ali, com a tarifa de cada uma vinda dos dados abertos da ANEEL." },
        { titulo: "Conta de luz do mês", gif: "assets/projetos/cadastro-conta-luz.gif", texto: "Registra o kWh e o valor da conta e mostra a diferença entre o que veio na conta e o que os aparelhos cadastrados somam." },
        { titulo: "Convite para a família", gif: "assets/projetos/convida-membro.gif", texto: "O dono convida pelo e-mail, a pessoa aceita na conta dela e passa a ver e editar os aparelhos da casa." }
      ],
      diagrama: "assets/projetos/diagrama-wattcheck.png",
      tabelas: ["usuario", "residencia", "membro", "convite", "eletrodomestico", "conta_luz", "tentativa_login", "tentativa_ip", "redefinicao_senha"],
      endpoints: [
        { metodo: "POST", rota: "/auth/login", descricao: "Login que devolve o token JWT, com trava por e-mail e por IP após senhas erradas" },
        { metodo: "POST", rota: "/auth/esqueci-senha", descricao: "Gera um link de uso único, válido por 30 minutos, para redefinir a senha" },
        { metodo: "POST", rota: "/residencias", descricao: "Cria uma casa com estado e distribuidora (quem cria vira o dono)" },
        { metodo: "GET", rota: "/residencias/{id}/consumo?bandeira=&busca=&ordem=", descricao: "Conta estimada da casa, aparelho por aparelho, do mais caro ao mais barato" },
        { metodo: "POST", rota: "/residencias/{id}/eletrodomesticos", descricao: "Cadastra um aparelho (dono e membros da família)" },
        { metodo: "POST", rota: "/residencias/{id}/contas-de-luz", descricao: "Registra a conta do mês e compara com a estimativa dos aparelhos" },
        { metodo: "POST", rota: "/residencias/{id}/convites", descricao: "Convida alguém para a família pelo e-mail (só o dono)" },
        { metodo: "POST", rota: "/convites/{id}/aceitar", descricao: "Aceita um convite e passa a ter acesso à casa" },
        { metodo: "GET", rota: "/tarifas?uf=", descricao: "Distribuidoras de um estado e a tarifa de cada uma (ANEEL)" },
        { metodo: "GET", rota: "/admin/contas?busca=&limit=&offset=", descricao: "Lista, bloqueia e exclui contas sem ver CPF nem casas (Admin)" }
      ],
      aprendizados: [
        "API em FastAPI com rotas separadas por assunto, validação com Pydantic (CPF com dígito verificador, senha forte, mês da conta) e erros 404, 409 e 422 com mensagens claras.",
        "Permissões por papel e por casa: cliente e administrador, dono e membro. Quem não faz parte da casa recebe 404, e os membros só veem o nome uns dos outros.",
        "Segurança: senhas com bcrypt, JWT, trava após senhas erradas por e-mail e por IP, e redefinição de senha com código de uso único guardado só como hash.",
        "Regra de negócio de verdade: tarifa por distribuidora com dados da ANEEL, bandeira tarifária e comparação entre a conta real e a estimativa.",
        "Banco com SQLAlchemy 2 e migrações com Alembic, com um teste que falha se um modelo mudar sem migração.",
        "139 testes com pytest e 98% de cobertura no back-end, testes do front com Vitest e Testing Library, tudo rodando no GitHub Actions.",
        "Docker Compose subindo a API e o front (nginx) com um único comando, já com um banco de demonstração."
      ]
    }
  ]
};
