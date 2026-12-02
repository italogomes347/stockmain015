# StockMain

Sistema web de gestão de estoque desenvolvido com React, JavaScript e Vite.

## Funcionalidades

- Cadastro, consulta, edição e exclusão de produtos com código, categoria, quantidade, estoque mínimo e preço.
- Pesquisa e filtros de produtos.
- Cálculo do valor total do estoque.
- Identificação de produtos com estoque baixo ou zerado.
- Registro de entradas e saídas, com bloqueio de saídas acima do saldo disponível.
- Histórico de atividades por conta.
- Relatórios com indicadores calculados a partir dos dados armazenados.
- Cadastro e login próprios do StockMain por e-mail e senha.
- Persistência de produtos e movimentações em arquivos JSON no Google Drive, sem banco de dados.
- Interface responsiva para desktop e dispositivos móveis.
- Validação de formulários e atualização dinâmica com estado React.

## Tecnologias

- React 19
- JavaScript ES6+
- Vite 6
- CSS
- Vercel Functions
- Google Drive API para armazenamento de arquivos JSON

## Armazenamento e autenticação

O projeto não utiliza banco de dados. Os dados das contas são armazenados em arquivos JSON no Google Drive, acessados exclusivamente pelo backend.

O usuário final cria uma conta no StockMain com e-mail e senha. Ele não precisa conectar uma conta Google nem autorizar acesso ao próprio Drive.

As senhas são armazenadas com hash derivado por scrypt e salt. A sessão é assinada no servidor e mantida em cookie HttpOnly. Credenciais e tokens do Google ficam somente nas variáveis de ambiente do backend; nunca devem ser enviados ao frontend ou versionados no Git.

## Configuração do Google Drive com OAuth 2.0

A integração usa OAuth 2.0 de uma conta Google comum (não usa Service Account).

1. Crie ou selecione um projeto no Google Cloud e ative a Google Drive API.
2. Configure a tela de consentimento OAuth e crie um cliente OAuth do tipo **Aplicativo da Web**.
3. Adicione como URI de redirecionamento autorizada exatamente a URL usada pelo ambiente:
   - Produção: `https://stockmain015.vercel.app/api/oauth`
   - Para outro domínio ou ambiente local, configure também a URI correspondente e defina a variável `GOOGLE_OAUTH_REDIRECT_URI` com essa mesma URL.
4. Crie uma pasta raiz no Google Drive da conta que será usada pelo StockMain e copie o ID da pasta pela URL.
5. Configure as variáveis abaixo no projeto da Vercel.
6. Abra `https://stockmain015.vercel.app/api/oauth` no navegador, entre com a conta Google que será proprietária dos arquivos e conclua a autorização.
7. A página de retorno exibirá o token de atualização. Copie-o diretamente para a variável sensível `GOOGLE_REFRESH_TOKEN` na Vercel. Não envie esse token por chat, e-mail ou commit.
8. Faça um novo deploy após configurar as variáveis.

### Variáveis de ambiente

| Variável | Conteúdo |
| --- | --- |
| `GOOGLE_CLIENT_ID` | ID do cliente OAuth 2.0 |
| `GOOGLE_CLIENT_SECRET` | Segredo do cliente OAuth 2.0 |
| `GOOGLE_REFRESH_TOKEN` | Token de atualização obtido no fluxo `/api/oauth` |
| `GOOGLE_OAUTH_REDIRECT_URI` | URI completa de callback, terminando em `/api/oauth` |
| `GOOGLE_DRIVE_ROOT_FOLDER_ID` | ID da pasta raiz do StockMain no Google Drive |
| `SESSION_SECRET` | Segredo aleatório forte, com pelo menos 32 caracteres, para assinar as sessões |

Configure as variáveis nos ambientes Vercel necessários (Production, Preview e Development). Marque credenciais e segredos como sensíveis. A `GOOGLE_OAUTH_REDIRECT_URI` deve corresponder exatamente à URI cadastrada no Google Cloud. O endpoint OAuth usa o domínio de produção padrão quando a variável não está definida, portanto configure-a explicitamente em previews e ambientes locais.

O backend cria dentro da pasta raiz as pastas `Logins` e `Usuarios`. O arquivo `usuarios.json` mantém o índice das contas. O estoque operacional atual é compartilhado entre os acessos e fica em `estoque-compartilhado.json`; arquivos individuais antigos são preservados durante a migração.

**Importante:** não publique tokens ou segredos no repositório. Se um segredo já foi exposto, revogue ou rotacione-o no provedor e atualize a variável na Vercel.

## Desenvolvimento

Instale as dependências:

```bash
npm install
```

Para iniciar apenas a interface Vite:

```bash
npm run dev
```

A interface utiliza rotas `/api` para autenticação e armazenamento. Para testar as funções serverless localmente, utilize o ambiente de desenvolvimento da Vercel com as variáveis de ambiente configuradas:

```bash
npx vercel dev
```

## Verificações

Gerar a versão de produção:

```bash
npm run build
```

Executar o ESLint:

```bash
npm run lint
```

## Publicação

A publicação será realizada pela Vercel, conectando o repositório GitHub e configurando as variáveis de ambiente descritas acima. A branch de produção é `main`. Não publique o sistema como GitHub Pages, pois a autenticação e o armazenamento dependem das funções serverless em `api/`.

## Estado da implementação

O código contempla cadastro, consulta, edição e exclusão de produtos, entradas e saídas, alertas de estoque mínimo, pesquisa, relatórios e exportação CSV. A persistência usa arquivos JSON no Google Drive, sem banco de dados. A integração precisa de validação no ambiente real antes de ser considerada pronta. Antes de considerar a aplicação pronta para produção, execute build, lint e testes reais de cadastro, login, persistência após recarga, isolamento entre contas e permissões do Drive.

Também precisam ser tratados e testados aspectos como limitação de tentativas de login e concorrência na atualização dos arquivos JSON. O projeto deve ser validado com estoque inicialmente vazio. Produtos e movimentações devem ser criados por meio da própria aplicação; dados de demonstração não devem ser usados como se fossem registros reais.


## Requisitos acadêmicos e evidências

| Requisito | Evidência no projeto | Validação necessária |
| --- | --- | --- |
| React e JavaScript | Componentes funcionais, estado e eventos React | Demonstrar os fluxos durante a apresentação |
| HTML e CSS responsivo | Interface adaptável e estilos próprios | Conferir desktop e dispositivos móveis |
| Arrays, objetos e funções | Dados de produtos, movimentações e funções utilitárias | Explicar exemplos reais do código |
| Métodos de array | Operações de listagem, filtragem e localização | Confirmar map, filter e find nos fluxos usados |
| Formulários e validações | Cadastro de conta e produtos | Testar dados válidos, inválidos e duplicados |
| Persistência | Arquivos JSON no Google Drive por funções serverless | Testar cadastro, login e recarga com o Drive autorizado |
| Gestão de estoque | Produtos, entradas, saídas, alertas e relatórios | Executar testes funcionais completos |
| Kanban | Quadro Trello da equipe | Manter cartões coerentes com o trabalho realizado |
| Git e GitHub | Branches de integrantes e branch de integração | Revisar commits, PRs e contribuições dos três integrantes |
| Protótipo Figma | Fluxos e telas do StockMain | Validar navegação e consistência com a aplicação |
| Publicação | Vercel com funções serverless | Validar ambiente, domínio e variáveis sensíveis |
| Apresentação | Demonstração e explicação técnica | Preparar participação dos três integrantes |

## Organização das branches

- feature/italo-redesign: identidade visual e experiência de interface.
- feature/higor-stability: testes automatizados e estabilidade das regras de estoque.
- feature/davi-documentation: documentação dos requisitos acadêmicos e evidências.
- integration/stockmain-final: consolidação das contribuições revisadas antes de qualquer atualização da branch de produção.

As branches individuais devem conter contribuições verificáveis de seus respectivos integrantes. A branch de integração não substitui revisão, testes ou aprovação da equipe. A branch main permanece protegida até a validação final.

## Testes automatizados

Execute os testes das regras utilitárias com:

```bash
npm test
```

Os testes automatizados cobrem cálculos de estoque, classificação de disponibilidade, geração de identificadores, validação de cadastro e edição, prevenção de códigos duplicados e formatação monetária. Eles não substituem testes de interface, autenticação, Google Drive, permissões, sincronização ou publicação.
