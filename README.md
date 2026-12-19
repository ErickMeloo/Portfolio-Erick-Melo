# Erick Melo | Portfólio

Portfólio de Erick Melo, estudante de Análise e Desenvolvimento de Sistemas na UNINASSAU Caruaru com experiência em suporte técnico, infraestrutura de TI e desenvolvimento web. Desenvolvido em HTML, CSS e JavaScript, com globo 3D interativo, fotos e projetos.

## Publicar no GitHub Pages

1. Extraia o ZIP no computador. Confira se a pasta aberta contém `index.html`, `estilo.css`, os arquivos JavaScript e a pasta `assets`.
2. No GitHub, crie um repositório, por exemplo `portfolio`. No plano gratuito, use um repositório público para o GitHub Pages. Antes de publicar, confira se quer disponibilizar o e-mail e as fotos, inclusive as que mostram colegas.
3. Escolha **uploading an existing file** no repositório vazio ou **Add file → Upload files**. Arraste o conteúdo extraído, incluindo a pasta `assets`. O arquivo `index.html` deve aparecer diretamente na raiz do repositório. Enviar apenas o ZIP não publica o site.
4. Confirme em **Commit changes** na branch `main`. Se a sua branch principal tiver outro nome, use esse nome no próximo passo.
5. Abra **Settings → Pages → Build and deployment**. Em **Source**, selecione **Deploy from a branch**. Escolha **main** e **/(root)** e clique em **Save**.
6. Quando a publicação terminar, abra **Visit site** em **Settings → Pages**. O endereço depende do nome escolhido para o repositório. Teste a abertura do PEAGE, as fotos, o globo e o contato.

[Guia oficial de publicação do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Testar e editar

Abra `index.html` no navegador ou use a extensão Live Server do VS Code. Não há instalação de dependências nem etapa de compilação. Para usar Python, execute `python -m http.server 8000` na pasta do projeto e abra `http://localhost:8000`.

- `index.html` contém a apresentação, as experiências, as conquistas e os ícones. A abertura usa o globo de Caruaru. O retrato original está em Sobre.
- `conteudo.js` concentra os dados de contato, perfil, habilidades técnicas, projetos e fotos. A propriedade `demo` contém o link de cada site. Para acrescentar projetos, use os itens existentes como modelo.
- `estilo.css` define cores, tipografia, animações e adaptação a diferentes telas.
- `app.js` controla a navegação, os cartões, o contato e as galerias. O contato oferece o aplicativo de e-mail, o Gmail e a cópia do endereço. O visitante confirma o envio em seu próprio aplicativo.
- `globo.js` e `assets/map.js` desenham o globo. Para girar, arraste ou use as setas do teclado. Para voltar a Caruaru, use Home com o globo em foco ou o controle que aparece depois de girar.
- `assets/` reúne fotografias, prévias do PEAGE, fonte, licenças e marca. Mantenha os nomes com as mesmas letras maiúsculas e minúsculas. A terceira foto da lista `faculdade` é o retrato em destaque na seção Sobre. As duas primeiras aparecem logo abaixo.

## Créditos

Fotografias fornecidas por Erick Melo. PEAGE CARBON X1 desenvolvido em equipe. Dados do globo derivados de Natural Earth via QGIS. Tipografia Inter e ícones Lucide com licenças incluídas em `assets/`. A marca GitHub identifica o serviço correspondente.

Os símbolos de HTML5, CSS3, JavaScript, Python e Visual Studio Code foram extraídos de Material Design Icons (Pictogrammers) e convertidos em caminhos SVG. Consulte `assets/mdi-license.txt`. Os símbolos pertencem às respectivas marcas. A imagem do VISION+ ilustra um conceito acadêmico.

## ERICK OS 3.0

- Os sete capítulos organizam origem, projetos selecionados, experiência profissional, conhecimentos, conquistas, laboratório e contato. O arquivo RETOMADA.md registra as decisões da edição.
- Na mudança de hospedagem, substitua o conteúdo de `og:image` no HTML pelo endereço público completo de `assets/capa.png`. No GitHub Pages, inclua o caminho do repositório quando aplicável. As imagens exibidas na página usam caminhos relativos.
- O perfil está em `perfil.github`. Os links diretos do HTML funcionam antes do carregamento do JavaScript. Atualize-os junto com o campo do perfil se mudar seu usuário.
- O site usa uma seleção manual de repositórios. Em `projetos`, preencha `repositorio` com o endereço confirmado e `descricaoRepo` com uma descrição curta. Apenas o código do PEAGE está vinculado à entrega atual. Não são necessárias chaves de API.
- Cada estudo de caso tem título, resumo, categoria, ferramentas, uma lista de pares em `secoes` e uma galeria em `fotos`. Use `lab: true` para conceitos no laboratório. Adicione capturas do Cadastro de Alunos quando disponíveis. O diagrama interativo explica as operações SQL, sem armazenar ou alterar dados.
- A lista `coresPeage` associa arquivos WebP a cores e nomes. O globo carrega sob demanda e usa `assets/globo.webp` como alternativa estática. O arquivo de dados geográficos é local.
- Confira a navegação por Tab, Escape, setas e toque após edições. As galerias com mais de uma imagem aceitam deslizar para os lados. Com movimento reduzido, o mapa parte de Caruaru e os efeitos de entrada ficam desativados.
