# 📘 GitHub Profile Viewer - Desafio JavaScript Avançado

Este projeto foi desenvolvido como parte do desafio do módulo **"Projeto Mundo Real com Fetch e GitHub"** da plataforma **Quest (Dev em Dobro)**.  
A aplicação consome a [API pública do GitHub](https://docs.github.com/pt/rest) para exibir informações completas e atualizadas sobre qualquer usuário do GitHub.

---

## 🚀 Funcionalidades

- 🔍 Busca de usuário pelo nome de login do GitHub.
- 👤 Exibição de dados do perfil:
  - Foto de perfil
  - Nome completo
  - Bio
  - Número de seguidores
  - Número de usuários que está seguindo
- 📁 Repositórios públicos:
  - Nome do repositório (com link)
  - Linguagem principal
  - Número de forks 🍴
  - Estrelas ⭐
  - Watchers 👀
- 🕹️ Últimos 10 eventos públicos do usuário:
  - `PushEvent`: nome do repositório + mensagem do commit
  - `CreateEvent`: nome do repositório + "Sem mensagem de commit"

---

## 🧠 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- GitHub REST API

---

## 🛠️ Como executar o projeto

1. Clone este repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
````

2. Acesse a pasta do projeto:

```bash
cd seu-repositorio
```

3. Abra o arquivo `index.html` no navegador
   (Recomendo usar a extensão **Live Server** no VSCode para facilitar)

---

## 📌 Requisitos

* Conexão com a internet (a API do GitHub é acessada em tempo real)
* Navegador moderno com suporte a módulos ES6

---

## 💡 Possíveis melhorias

* Estilização mais refinada com CSS/Frameworks
* Paginação de repositórios e eventos
* Dark mode 🌙
* Armazenamento em cache para evitar múltiplas requisições

---

## 🧙‍♂️ Desenvolvido por

**Adrian Mindelo Trindade**
Projeto realizado no curso **DevQuest - Dev em Dobro**

