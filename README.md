# Sistema de Controle de Tarefas

Este projeto implementa um **sistema simples de controle de tarefas** (CRUD) para demonstrar conceitos básicos de desenvolvimento web. A aplicação permite:

- **Cadastro de tarefas** com título;
- **Listagem das tarefas** registradas;
- **Marcação de tarefas como concluídas** (e remoção da marcação);
- **Exclusão de tarefas**;
- **Filtragem por status**: todas, pendentes ou concluídas.

## Tecnologias utilizadas

- **HTML5** para estruturação da página;
- **Tailwind CSS via CDN** para estilização e responsividade;
- **JavaScript** puro para manipulação do DOM, lógica de CRUD e armazenamento no **LocalStorage**.

## Instalação e execução

1. Clone o repositório para sua máquina:

   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   cd seu-repositorio/todo-app
   ```

2. Não é necessária a instalação de dependências externas, pois o projeto utiliza apenas recursos nativos do navegador e Tailwind via CDN.

3. Para executar a aplicação, abra o arquivo `index.html` em um navegador moderno (ex.: Chrome, Firefox):

   - Clique duas vezes no arquivo `index.html`, ou;
   - Via linha de comando, abra um servidor simples:

     ```bash
     # usando python3
     python3 -m http.server 8000
     # em seguida acesse http://localhost:8000 no navegador
     ```

4. Após abrir a página, utilize o formulário para cadastrar novas tarefas. Utilize os botões de filtro para visualizar tarefas pendentes, concluídas ou todas.

## Estrutura do projeto

- `index.html`: página principal com formulário, filtros e lista de tarefas.
- `app.js`: script JavaScript contendo a lógica de CRUD, armazenamento e renderização.
- Não há necessidade de um arquivo CSS separado, pois a estilização é feita via Tailwind.

## Observações

- As tarefas são armazenadas no `LocalStorage` do navegador, garantindo persistência mesmo ao recarregar a página.
- O projeto foi desenvolvido para fins didáticos, podendo ser expandido com novas funcionalidades, integração com back-end, banco de dados etc.

---

Desenvolvido por Gustavo (exemplo) como parte de um exercício prático de ADS.