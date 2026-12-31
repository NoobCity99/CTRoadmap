![CTRoadmap](../readmebanner8.png)

<p align="center">
  <a href="https://github.com/NoobCity99/CTRoadmap/stargazers">
    <img src="https://img.shields.io/github/stars/NoobCity99/CTRoadmap?style=for-the-badge&logo=github&color=E53935">
  </a>
  <a href="https://github.com/NoobCity99/CTRoadmap/pkgs/container/ctroadmap">
    <img src="https://img.shields.io/badge/dynamic/json?url=https://ghcr-badge.elias.eu.org/api/NoobCity99/CTRoadmap/ctroadmap&query=downloadCount&label=DOWNLOADS&logo=docker&style=for-the-badge">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Synology-UGreen-green?style=for-the-badge&logo=sega">
  <img src="https://img.shields.io/badge/ARM64-READY-yellow?style=for-the-badge">
</p>

<p align="center">
  <strong>Idioma</strong><br>
  <a href="../README.md"><img src="../frontend/public/assets/i18n/flags/en.svg" width="28" height="28" alt="English" title="English"></a>
  <a href="README.es.md"><img src="../frontend/public/assets/i18n/flags/es.svg" width="28" height="28" alt="Español" title="Español"></a>
  <a href="README.it.md"><img src="../frontend/public/assets/i18n/flags/it.svg" width="28" height="28" alt="Italiano" title="Italiano"></a>
  <a href="README.bg.md"><img src="../frontend/public/assets/i18n/flags/bg.svg" width="28" height="28" alt="Български" title="Български"></a>
  <a href="README.de.md"><img src="../frontend/public/assets/i18n/flags/de.svg" width="28" height="28" alt="Deutsch" title="Deutsch"></a>
  <a href="README.en-GB.md"><img src="../frontend/public/assets/i18n/flags/en-GB.svg" width="28" height="28" alt="English (United Kingdom)" title="English (United Kingdom)"></a>
  <a href="README.fr.md"><img src="../frontend/public/assets/i18n/flags/fr.svg" width="28" height="28" alt="Français" title="Français"></a>
  <a href="README.nl-NL.md"><img src="../frontend/public/assets/i18n/flags/nl-NL.svg" width="28" height="28" alt="Nederlands (Nederland)" title="Nederlands (Nederland)"></a>
  <a href="README.pl.md"><img src="../frontend/public/assets/i18n/flags/pl.svg" width="28" height="28" alt="Polski" title="Polski"></a>
  <a href="README.pt-BR.md"><img src="../frontend/public/assets/i18n/flags/pt-BR.svg" width="28" height="28" alt="Português (Brasil)" title="Português (Brasil)"></a>
  <a href="README.ro.md"><img src="../frontend/public/assets/i18n/flags/ro.svg" width="28" height="28" alt="Română" title="Română"></a>
  <a href="README.zh-TW.md"><img src="../frontend/public/assets/i18n/flags/zh-TW.svg" width="28" height="28" alt="繁體中文（台灣）" title="繁體中文（台灣）"></a>
</p>

<p align="center">
  <a href="#instalar-a-versão-beta-com-o-docker"><strong>INSTALAÇÃO</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#recursos"><strong>RECURSOS</strong></a>
  &nbsp;&nbsp; | &nbsp;&nbsp;
  <a href="#desenvolvimento"><strong>DESENVOLVIMENTO</strong></a>
</p>

O CTRoadmap é uma aplicação que você hospeda para criar diagramas e documentar seu **laboratório doméstico**. Vá além dos desenhos do PowerPoint e registre nós, serviços, armazenamento, scripts, configurações, URLs e as dependências entre eles. A aplicação é independente, roda no Docker, abre no navegador e salva a documentação em atlas.json.

O CTRoadmap mantém os dados localmente, sem monitorar ou controlar seus sistemas. O novo recurso opcional **Instantâneo do sistema** coleta informações em modo somente leitura quando você executa a ferramenta no host Linux. A aplicação web não inicia verificações de rede nem adiciona itens automaticamente. Você revisa e aprova as alterações antes de salvá-las no atlas.

<table>
  <tr>
    <td><img src="../assets/v11 canvas.png" width="100%" alt="Tela de desenho"></td>
    <td><img src="../assets/v11 hbook.png" width="100%" alt="Editor de código"></td>
  </tr>
  <tr>
    <td><img src="../assets/v11 prism.png" width="100%" alt="Modo de planejamento"></td>
    <td><img src="../assets/v11 rack.png" width="100%" alt="Rack"></td>
  </tr>
</table>

## Instalar a versão beta com o Docker

Na instalação padrão do Linux, **use o instalador abaixo**. Ele configura a aplicação Docker e os componentes do host necessários para as atualizações e os instantâneos.

### Instalação padrão no Linux com Docker

Requisitos

- Servidor Linux
- Docker
- Docker Compose v2
- `curl`
- Bash, `sha256sum`, utilitários padrão do Linux e certificados de autoridades certificadoras
- Porta 8088 acessível se você usar outro dispositivo para abrir o CTRoadmap

Instalação recomendada

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh -o CTR_install.sh
chmod +x CTR_install.sh
./CTR_install.sh
```

O instalador baixa e verifica o atualizador confiável do host, `ctr_update.sh`. O atualizador prepara os diretórios, instala as ferramentas de instantâneo, configura o Docker Compose, inicia o CTRoadmap e verifica se ele funciona. **A instalação não faz nenhuma varredura da rede.**

Instalação com um único comando

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_install.sh | bash
```

Diretório personalizado

```bash
CTR_INSTALL_DIR=/opt/ctroadmap-beta ./CTR_install.sh
```

Após a instalação, abra o endereço a seguir.

```text
http://YOUR-SERVER-IP:8088
```

Diretório padrão

```text
~/ctroadmap-beta
```

O instalador implanta a imagem oficial do Docker para a versão beta do CTRoadmap.

```text
ghcr.io/noobcity99/ctroadmap:beta
```

Você não precisa clonar o repositório nem instalar Python, Node.js, npm ou WhosThere por conta própria. O instalador e o atualizador cuidam dos componentes necessários.

### Suporte a AMD64 e ARM64 a partir da v0.9

Desde a **v0.9.0-beta**, o CTRoadmap funciona no Linux em **AMD64 (x86-64)** e **ARM64 (ARM de 64 bits)**, inclusive em servidores domésticos ARM, computadores de placa única e dispositivos NAS compatíveis.

A mesma marca `:beta` atende às duas arquiteturas. O Docker seleciona a variante correta. **Você usa o mesmo download, a mesma marca e o mesmo procedimento.**

Na instalação padrão, os utilitários também instalam as ferramentas de instantâneo da arquitetura correta. No NAS ou Portainer, siga o processo de instalação e atualização da plataforma.

### Instalação no Synology, NAS ou Portainer

É possível implantar o CTRoadmap em ambientes Docker gerenciados por NAS ou Portainer. Cada plataforma tem seu próprio processo de instalação e gerenciamento de contêineres.

Baixar ou atualizar a imagem nessas plataformas **não instala nem registra** o atualizador do host Linux ou as ferramentas de instantâneo. Nesta versão beta, o instantâneo do sistema fica indisponível no modo **Platform / NAS Managed**.

Instruções para NAS e Portainer

**https://mariushosting.com/?s=ctroadmap**

### Comandos comuns de gerenciamento

Para a instalação padrão do Linux

```bash
cd ~/ctroadmap-beta
docker compose logs -f
docker compose down
docker compose up -d
./ctr_update.sh
```

Se você instalou em outro diretório, use esse caminho na primeira linha.

### Desinstalação

```bash
curl -fsSL https://raw.githubusercontent.com/NoobCity99/CTRoadmap/main/CTR_uninstall.sh -o CTR_uninstall.sh
chmod +x CTR_uninstall.sh
./CTR_uninstall.sh
```

Por padrão, o desinstalador interrompe o CTRoadmap e mantém a instalação e os dados persistentes.

Para uma instalação personalizada

```bash
CTR_INSTALL_DIR='/absolute/install/path' bash ./CTR_uninstall.sh
```

Antes da exclusão completa, faça backup do que quiser manter. Para confirmar a exclusão, digite a palavra a seguir.

```text
DELETE
```

<details>
<summary><strong>Desinstalação avançada e recuperação</strong></summary>

O desinstalador identifica a instalação exata antes de excluir qualquer item. Primeiro tenta a exclusão normal e só usa `sudo` se restarem arquivos protegidos criados pelo contêiner.

Se a configuração do Compose estiver ausente ou danificada, ele pode identificar a instalação pelos diretórios locais `data` e `exports` ou pelo contêiner esperado e suas montagens de associação. Em caso de dúvida, a exclusão é interrompida.

A exclusão completa remove apenas a instalação identificada e a referência exata da imagem sem uso quando é possível identificá-la com segurança. Outras marcas, arquivos auxiliares de outros programas, redes e logs de teste são preservados.

</details>

Diretórios padrão para dados, exportações e transferência de instantâneos

```text
~/ctroadmap-beta/data
~/ctroadmap-beta/exports
~/ctroadmap-beta/imports
```

O atualizador instala os utilitários de instantâneo do host em `~/ctroadmap-beta/tools/`.

## Executar com o Docker

Use o Docker Compose para gerenciar uma instância **já instalada**. Para uma instalação nova no Linux, use o instalador acima. Baixar a imagem ou executar `docker compose up` não registra o atualizador nem instala as ferramentas de instantâneo. O arquivo `docker-compose.yml` do repositório é para compilações de desenvolvimento.

```bash
docker compose up -d
```

Abrir no navegador

```text
http://localhost:8088
```

Parar

```bash
docker compose down
```

Exibir logs

```bash
docker compose logs -f
```

A **aplicação web** apenas informa se há atualizações e se os instantâneos estão disponíveis. Ela não executa comandos de shell ou do Docker, não inicia o atualizador nem varreduras e não monta o soquete do Docker. Você executa os comandos do host no terminal.

## Atualizar o CTRoadmap

Na instalação padrão do Linux, o **atualizador do host** (`ctr_update.sh`) atualiza a aplicação e mantém a integração dos instantâneos. A partir da v0.2.0, ele também pode se atualizar com segurança durante a execução normal.

O CTRoadmap avisa quando há uma atualização. **Você decide quando executar os comandos no host.** A aplicação web nunca faz a atualização por conta própria.

Selecione o botão animado de atualização na barra superior ou abra

**Configurações → Updates & App Data → Updates**

A tela mostra as versões em execução e disponível, o método de atualização, o status do atualizador, as notas de versão e o resultado da última atualização do host.

Vídeo sobre o novo processo

**https://youtu.be/J1XttoXelqs**

### Instalações padrão do Linux

Execute os comandos a seguir. Ajuste o caminho se você usou outro diretório.

```bash
cd ~/ctroadmap-beta
./ctr_update.sh
```

Quando há uma atualização, a opção **BACKUP ATLAS + COPY UPDATE COMMAND** pode aparecer. A aplicação salva o atlas, inicia o download de um backup JSON com data e hora e copia o comando para você executar no host.

O `ctr_update.sh` realiza estas tarefas no host.

- Valida a instalação, a configuração do Docker e do Compose e a arquitetura.
- Procura uma versão compatível e verificada do próprio atualizador e pode instalá-la antes de prosseguir.
- Impede atualizações simultâneas.
- Prepara e verifica a montagem somente leitura de `imports/` e preserva as montagens personalizadas compatíveis de dados e exportações.
- Instala ou repara em `tools/` as ferramentas verificadas de instantâneo, incluindo WhosThere, inventário local e normalização.
- Baixa a imagem atual, recria o contêiner se necessário e verifica `/api/health`.
- Registra o status do atualizador e da integração para mostrar a disponibilidade e os resultados anteriores.

O mesmo comando repara a integração dos instantâneos mesmo com a imagem atualizada. Ele não edita o atlas, não limpa recursos do Docker, não instala pacotes do sistema, não usa `sudo` sem avisar e não move a instalação.

A atualização do contêiner não tem reversão automática. Em caso de falha, o atualizador preserva os dados do atlas e as exportações e mostra o diagnóstico antes da nova tentativa. Confira os backups importantes antes de atualizar.

### Migração única do atualizador antigo

O **Host Updater v0.1.1** não consegue se atualizar sozinho. Faça uma configuração única para instalar a **v0.2.0**, compatível com a v0.9. Uma das mensagens abaixo pode substituir a ação normal.

- **FINISH UPDATE SETUP** — Conclua a configuração
- **REPAIR REQUIRED** — Reparo necessário
- **UPDATER REFRESH REQUIRED** — Renove o atualizador
- **LEGACY UPDATE METHOD DETECTED** — Método antigo detectado

**Você não precisa reinstalar o CTRoadmap.** Execute o comando verificado de configuração ou reparo fornecido na tela. A opção `--register-only` instala e registra o atualizador compatível sem baixar outra imagem, reiniciar a aplicação, alterar o Compose ou instalar ainda as ferramentas de instantâneo.

Em seguida, conclua a atualização.

1. Volte a **Configurações → Updates & App Data → Updates** e selecione **Check Now**.
2. Execute o comando indicado ou `./ctr_update.sh` no diretório de instalação.
3. Aguarde a atualização e a instalação ou verificação de `imports/` e das ferramentas de instantâneo. As próximas correções compatíveis usarão o comando normal.

Esse processo também atende a quem pulou uma versão de transição ou atualizou apenas o contêiner. **A imagem sozinha não atualiza o utilitário do host nem habilita os instantâneos.** A aplicação precisa confirmar a integração.

### Instalações gerenciadas por NAS ou Portainer

**Não mude** uma pilha gerenciada por NAS ou Portainer para o atualizador do host Linux.

Escolha **Platform / NAS Managed** nas configurações de atualização e continue usando o processo da plataforma.

**https://mariushosting.com/?s=ctroadmap**

A janela deixa de oferecer o comando do Linux. O menu de instantâneos da v0.9 fica desabilitado porque atualizar só o contêiner não prepara as ferramentas e a montagem necessárias.

### Verificações e lembretes

**Check Now** verifica agora se há atualizações sem ativar verificações permanentes em segundo plano.

Se o manifesto estiver inacessível, informações anteriores podem continuar visíveis. Os comandos só voltam a aparecer após uma verificação online bem-sucedida.

**Remind Me Later** adia o aviso por 24 horas nesse navegador.

Se o atualizador relatar uma falha, **UPDATE FAILED** tem prioridade. Analise o erro antes de tentar novamente.

### Backup do atlas antes da atualização

Antes de executar o comando, você pode baixar na janela de atualização um backup JSON com data e hora. Ele inclui a estrutura e a documentação do atlas. Para os demais arquivos, siga a próxima seção.

## Dados e backup

O CTRoadmap mantém os dados persistentes fora do contêiner descartável. Substituir ou atualizar o contêiner preserva o atlas.

### Backup rápido do atlas

Use **Download Your Atlas** / **BACKUP ATLAS** para baixar uma cópia portátil do atlas em JSON.

### Backup completo do CTRoadmap

Guarde **`data/` e `exports/`** para restaurar o atlas, os arquivos enviados, as configurações e os arquivos gerados. Inclua os instantâneos importantes de `imports/`, a configuração do Compose e o arquivo `.env` personalizado, se houver. Em geral, o atualizador pode reinstalar os utilitários de `tools/`.

Este exemplo parte do diretório padrão e cria um backup com data e hora **fora da pasta de instalação**.

```bash
cd ~/ctroadmap-beta
backup_dir="$HOME/ctroadmap-backups/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$backup_dir"
cp -a data exports docker-compose.yml "$backup_dir/"
[ ! -d imports ] || cp -a imports "$backup_dir/"
[ ! -f .env ] || cp -a .env "$backup_dir/"
```

Ajuste o `cd` inicial se necessário. Proteja os backups que contêm o código de acesso ou configurações privadas. Guarde cópias importantes fora da instalação antes de desinstalar ou fazer alterações destrutivas no host.

Dados persistentes e utilitários

- `data/atlas.json` — Atlas principal com blocos, relações, famílias, pilhas, racks, fluxos, configurações do manual e camadas
- `data/history/` — Histórico contínuo para desfazer e refazer
- `data/assets/icons/` — Ícones enviados pela biblioteca
- `data/assets/handbook/` — Logotipos do manual
- `data/auth.json` — Configuração do código local e estado das sessões quando habilitado
- `data/update_state.json` — Preferências e avisos de atualização em cache
- `data/host_updater_state.json` — Registro do atualizador, último resultado e integração dos instantâneos
- `exports/` — Arquivos Markdown, YAML, Mermaid, PDF e outras exportações
- `imports/ctr-system-snapshot.json` — Último instantâneo gerado pelo comando do host, opcional para revisão posterior
- `tools/` — Utilitários verificados do host que normalmente podem ser reinstalados

O JSON portátil não inclui imagens enviadas, autenticação, histórico, estado das atualizações, instantâneos nem exportações.

Na barra de ferramentas, você pode desfazer e refazer alterações mesmo após reiniciar o navegador ou o contêiner. O arquivo `data/atlas.json` pode ser copiado ou importado separadamente.

# Recursos

## Código de acesso local

A autenticação opcional da interface web fica desabilitada até você configurar um código.

Em **Configurações → Passcode**, crie ou altere o código, encerre a sessão deste navegador ou todas as sessões ativas, ou remova a proteção.

Esse controle protege o acesso à aplicação local. Proteja também a rede e o host se permitir acesso fora de uma LAN ou VPN confiável.

## Visão geral dos recursos

### Editor da tela de desenho

Na tela de desenho, mostre como os sistemas do laboratório se relacionam.

- Crie, edite, duplique, exclua, arraste, pesquise e filtre blocos.
- Represente nós, serviços, contêineres, unidades, montagens, scripts, configurações, referências a segredos, fluxos, dispositivos IoT, URLs, verificações e notas.
- Defina nós principais e organize os blocos filhos sob os sistemas correspondentes.
- Defina o tipo de relação e edite rótulos, notas, extremidades, portas e direção.
- Arraste uma conexão entre blocos para abrir **Criar relação**. Escolha a estrutura, com ou sem vínculo pai-filho, e o tipo de conector. Só aparecem opções válidas para a hierarquia e a família.
- Passe os conectores pelos blocos ou contorne-os.
- Bloqueie a tela para navegar sem alterações acidentais.
- Registre os comandos de verificação e os resultados esperados sem executá-los.
- Use o salvamento automático ou selecione **Salvar** para salvar imediatamente.

### Blocos de fluxo e raias

Documente procedimentos junto aos sistemas envolvidos.

- Adicione um fluxo pela **Paleta de blocos**, selecione o bloco e escolha **Abrir área de trabalho de fluxos**.
- Crie raias editáveis com processo, decisão, espera, ação do usuário, início, fim e nota.
- Mova os elementos entre raias e conecte-os em um fluxo visual.
- Vincule as raias a blocos ou famílias do atlas.
- Edite a documentação, as raias, os elementos, os conectores e as referências na área de trabalho do fluxo.
- Consulte o diagrama de raias no manual em modo somente leitura e exporte o diagrama inteiro em PNG.
- Abra apenas para leitura os fluxos bloqueados pelo ciclo de vida.

Os fluxos antigos baseados em etapas continuam editáveis. Os novos usam raias. O CTRoadmap não executa procedimentos nem verificações documentadas.

### Manual

O manual organiza a documentação técnica, as notas de configuração, as referências de rede e os registros físicos diretamente do atlas, sem manter uma cópia separada.

- **Navegação.** Explore nós principais, famílias, hierarquias e relações. Alterne entre artigos e blocos da tela de desenho e consulte os fluxos associados.
- **NotePages.** Mantenha várias páginas nomeadas por bloco em texto simples, Markdown, configuração ou código. Reordene as guias e edite a documentação importada dos instantâneos.
- **Editor de código.** Edite scripts e configurações no manual ou em página inteira. Use realce de sintaxe para 30 linguagens, rascunhos, comparação de código e verificações de configuração. Ao trocar de rascunho, você mantém a posição e o histórico local.
- **HyperNotes.** Use `@@` para navegar entre blocos em Markdown ou inserir valores atuais dos campos nas notas e no código. Os links funcionam no manual e nos PDFs compatíveis.
- **Catálogo de endereços.** Reúna IPs, domínios e URLs do atlas. Abra endereços reconhecidos em campos compatíveis e volte ao documento de origem.
- **Infraestrutura física.** Consulte equipamentos nos racks, portas, painéis de conexão, listas de cabos, baias de unidades e armazenamento de servidores.
- **Exportação.** Salve páginas e rascunhos em PDF, texto, Markdown ou arquivos de configuração e código adequados. Gere o manual em PDF com capa, navegação, sumário hierárquico, indicadores, volumes e seções configuráveis, incluindo endereços, raias, cabeamento físico e documentação opcional dos instantâneos.
- **Personalização.** Adicione seu logotipo e leia o manual na exibição móvel somente leitura.

### Editor de racks

Represente a disposição física, as conexões e o armazenamento sem alterar a hierarquia lógica da tela de desenho.

- **Organização.** Posicione equipamentos em unidades específicas na frente, atrás ou nos dois lados do rack. Vincule blocos existentes ou crie componentes locais do rack.
- **Posicionamento.** Configure largura e profundidade, visualize o encaixe ao arrastar e adapte a posição ao espaço livre. Alguns equipamentos também podem ficar acima de racks compatíveis.
- **Cabeamento.** Defina portas e conecte dispositivos compatíveis para DATA, VIDEO e POWER, incluindo PoE. Siga os cabos por painéis, backplanes, faces do rack e vários segmentos. Desconectar uma extremidade temporariamente mantém a documentação.
- **Rastreamento.** Identifique conexões e circuitos na tabela de conexões. Selecione equipamentos ou portas para destacar os caminhos associados.
- **Armazenamento.** Associe baias diretas ou com backplane e posições numeradas de unidades de servidor aos equipamentos e documente tudo no manual.
- **Painéis frontais.** Use esquemas ou imagens, crie painéis cegos de ABS e personalize ventoinhas e grades.
- **Aparência.** Ajuste cores, fundos, acabamentos, alças, rodízios, aparência dos equipamentos e ilustrações.
- **Documentação.** Inspecione os racks no computador ou celular, gere imagens e consulte equipamentos, cabos e armazenamento no manual e nos PDFs compatíveis.

### Camadas

Crie, renomeie, edite e exclua exibições salvas do mesmo atlas. Filtre por tipo de bloco, ciclo de vida, família e visibilidade das relações. Alterne entre layouts disponíveis sem duplicar nem excluir infraestrutura.

### Modo de planejamento

Crie blocos e relações planejados separadamente dos que estão em operação. A aparência distingue os dois estados. Ative os itens quando concluir o trabalho.

### Famílias

Agrupe blocos existentes em regiões com nome e cor. Use as famílias no manual e nos filtros de camada. Mova ou redimensione a região sem alterar as relações entre os blocos.

### Pilhas

Agrupe blocos irmãos de um nó e itens filhos de montagens compatíveis em pilhas compactas. Expanda, focalize ou desempilhe itens sem apagar nem alterar os objetos e suas relações.

### Instantâneo do sistema e INGEST

Quando você solicita, as ferramentas do host combinam uma única varredura da LAN pelo **WhosThere** com o **inventário local do Linux** de serviços, contêineres, redes, armazenamento e montagens. Elas validam e reúnem os resultados em modo somente leitura, sem alterar serviços ou o atlas.

1. **Coletar.** Em **Importar → Instantâneo do sistema**, selecione **COPY COMMAND**. Execute o comando no terminal do host Linux ou por SSH. A aplicação web não o executa.
2. **Preparar.** As ferramentas geram `imports/ctr-system-snapshot.json`. O Docker monta o arquivo para leitura. A janela aguarda um arquivo válido mais recente e oferece **REVIEW SNAPSHOT**. Você também pode revisar o arquivo atual depois.
3. **Revisar.** No painel INGEST, confira os detalhes, selecione os itens, ajuste os tipos e a hierarquia e resolva possíveis correspondências com blocos existentes.
4. **Importar.** Escolha **IMPORT SELECTIONS** para adicionar os itens aprovados. Para substituir o atlas, selecione explicitamente **Replace the current Atlas with this ingest**. A varredura sozinha não adiciona nada.

O único nome aceito é **`ctr-system-snapshot.json`**. Cópias como `ctr-system-snapshot (1).json` são ignoradas. Não há histórico de varreduras nem monitoramento contínuo. Só um arquivo mais novo substitui o anterior. Arquive cópias renomeadas em outro local. Após importar, consulte e edite a documentação nas NotePages do manual.

**Disponibilidade.** Na instalação padrão do Linux, o atualizador prepara as ferramentas e a montagem somente leitura. Até a confirmação dessa configuração, por exemplo após atualizar só a imagem, **Importar → Instantâneo do sistema** fica desabilitado e aponta para as instruções de atualização. A versão beta v0.9 não oferece instantâneos no modo **Platform / NAS Managed**.

### Importação e exportação

**Backup e restauração do atlas**

- Baixe o atlas como JSON portátil. Ao importar, valide o arquivo e veja a prévia antes da substituição.

**Instantâneo do sistema e INGEST**

- Execute a varredura opcional, revise os resultados e adicione itens ou substitua o atlas. Consulte [Instantâneo do sistema e INGEST](#instantâneo-do-sistema-e-ingest).

**Importação assistida por LLM**

- Selecione **Importar → Importação assistida por LLM** para baixar o **guia de importação para LLM**.
- Forneça o guia e seu inventário ou documentação a um modelo de linguagem externo de sua escolha. Peça um arquivo `atlas.json` e use **Importar → Importar JSON do atlas** para validar e importar o resultado.
- O CTRoadmap não executa nem contata modelos. **A importação JSON substitui o atlas após a confirmação.** O instantâneo adiciona itens por padrão.

**Documentos**

- Exporte em Markdown, YAML ou Mermaid. Gere o manual em PDF formatado com opções de catálogo de endereços, raias, instantâneos e sumário.

**Imagens**

- Configure o título e o cartão de título e exporte toda a camada ativa com seus estilos em PNG.
- Exporte o diagrama completo de um fluxo em PNG pelo artigo do manual.

Imagens, autenticação, histórico, status das atualizações e exportações anteriores ficam fora do JSON do atlas. Para manter tudo, faça backup completo dos dados persistentes.

### Exibição móvel

No celular ou tablet, consulte os itens abaixo por toque em modo somente leitura para evitar edições acidentais.

- Tela de desenho
- Manual
- Rack
- Fluxos e diagramas de raias

### Aparência

Em **Configurações → Appearance / Themes**, escolha **CLASSIC** ou **ZIMA**. Veja a prévia de temas e fundos antes de aplicá-los. Atribua aos blocos ícones internos ou enviados à biblioteca. Ajuste a aparência da tela e dos conectores sem alterar o atlas.

### Configurações e administração

A janela central agrupa os controles por seção.

- **APPEARANCE / THEMES** — Aparência, temas e fundos da tela
- **UPDATES & APP DATA** — Status das atualizações, disponibilidade do atualizador, verificações e metadados
- **PREFERENCES** — Interface e interações
- **DEBUG LOG** — Consulta e exportação de logs de diagnóstico
- **PASSCODE** — Código de acesso e sessões

A janela também oferece tutoriais e links da comunidade. Etapas, comandos de verificação e resultados esperados servem apenas como documentação.

## Desenvolvimento

### Modelo de código dividido

O CTRoadmap usa um modelo **open core**. O repositório público se concentra na tela de desenho e nos diagramas. A aplicação completa, com manual, racks e exibição móvel, é desenvolvida em um repositório privado e distribuída na imagem Docker pública.

O código público cobre parte da aplicação distribuída e pode estar defasado nos diagramas. Pretendo alinhar a tela pública à versão lançada aos poucos e manter a flexibilidade para desenvolver outros recursos.

**Contribuições.** Como os repositórios diferem, abra uma issue ou discussão antes de iniciar mudanças grandes que queira incorporar ao projeto.

### Método de desenvolvimento RailCoding

Desenvolvo o CTRoadmap com a ajuda do agente de programação CODEX usando um método que chamo de **RailCoding**. Planejo e projeto tudo em um projeto do ChatGPT, envio as especificações finais ao CODEX e faço testes abrangentes.

Defino requisitos, decisões de design e arquitetura e restrições. Divido a implementação em tarefas bem delimitadas e verifico os resultados.

1. **Planejar.** Documentar o comportamento, o escopo, as restrições e os critérios de aceitação.
2. **Definir limites.** Seguir a documentação, as referências de arquitetura e o `AGENTS.md` para preservar os recursos existentes.
3. **Implementar em etapas.** Revisar o código e o impacto na arquitetura a cada etapa.
4. **Validar e testar.** Conferir esquemas, interfaces e compatibilidade, compilar e executar testes automatizados e manuais.
5. **Aprimorar.** Investigar falhas, corrigir regressões, verificar o comportamento e documentar antes de prosseguir.

O CODEX escreve 99% do código. **As pessoas decidem o design, o rumo do desenvolvimento, as prioridades de teste e a aprovação das versões.**

Esse processo reproduzível complementa as práticas de engenharia de software. Não elimina todos os erros, mas ajuda a detectá-los antes do lançamento e mantém a responsabilidade técnica no uso da IA.

## Atalhos de teclado

| Atalho | Ação |
| --- | --- |
| `Ctrl/Cmd + S` | Salvar imediatamente |
| `Ctrl/Cmd + D` | Duplicar o bloco selecionado |
| `Delete / Backspace` | Excluir o bloco ou a relação selecionada |
| `/` | Mover o foco para a pesquisa |
| `Escape` | Limpar a seleção |

## API

<details>
<summary><strong>Referência avançada da API</strong></summary>

```text
GET  /api/health
GET  /api/app/version
GET  /api/app/update
GET  /api/app/update?force=true
PUT  /api/app/update/settings

GET  /api/auth/status
POST /api/auth/setup
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/change-passcode
POST /api/auth/remove-passcode
POST /api/auth/logout-all

GET  /api/atlas
PUT  /api/atlas
POST /api/atlas/preview
GET  /api/atlas/history
POST /api/atlas/history/undo
POST /api/atlas/history/redo

GET  /api/system-snapshot/status
POST /api/system-snapshot/review

POST   /api/assets/icons
GET    /api/assets/icons
GET    /api/assets/icons/{filename}
DELETE /api/assets/icons/{filename}
POST   /api/assets/handbook/logo
GET    /api/assets/handbook/logo/{filename}

POST /api/export/{format}
GET  /api/export/{format}/download
POST /api/export/handbook/pdf
GET  /api/export/handbook/pdf/download

GET  /api/debug/log
POST /api/debug/log/clear
```

O servidor exporta `markdown`, `yaml` e `mermaid`. O PDF do manual usa pontos de extremidade próprios. O navegador gera os PNGs da tela e dos fluxos sem usar a exportação do servidor. Os pontos de extremidade dos instantâneos leem ou revisam os dados locais sem iniciar varreduras no host.

</details>

## Licença

O CTRoadmap usa a licença Apache 2.0. Confira [LICENSE](../LICENSE).

## Colaboradores

- NoobCity99
- OpenAi CODEX
