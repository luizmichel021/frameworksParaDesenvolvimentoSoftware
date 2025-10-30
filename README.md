# Frameworks para Desenvolvimento de Software — UNOPAR Anhanguera

Este repositório contém **dois projetos práticos** desenvolvidos durante a disciplina **Frameworks para Desenvolvimento de Software**, do curso de **Engenharia de Software — UNOPAR Anhanguera**.
Os projetos demonstram o uso de **HTML5, CSS3, JavaScript, Bootstrap, jQuery** e integração com a **API pública ViaCEP**, aplicando conceitos fundamentais de desenvolvimento front-end moderno.

---

## 📁 Estrutura do Repositório

```
frameworksParaDesenvolvimentoSoftware/
│
├── 📂 CepAplication
│   ├── WEB/WEBINF/jsp/index.html
│   ├── js/controller.js
│   ├── css/style.css
│   └── README.md
│
└── 📂 CadUsuarioAplication
    ├── WEB/WEBINF/jsp/index.html
    ├── js/main.js
    ├── js/validation.js
    ├── css/style.css
    └── README.md
```

---

## 🚀 Projeto 1 — Consulta de Endereço (ViaCEP)

### 🧬 Descrição

Aplicação web simples que consome a **API pública ViaCEP**, permitindo buscar automaticamente informações de endereço a partir do CEP digitado pelo usuário.

### ⚙️ Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (Fetch API)
* Bootstrap 5

### 📌 Funcionalidades

* Campo para digitar o CEP
* Busca automática de **Rua**, **Bairro**, **Cidade** e **Estado**
* Validação de CEP inexistente
* Layout responsivo com Bootstrap

### 🔗 Exemplo da Requisição

```javascript
fetch(`https://viacep.com.br/ws/${cep}/json/`)
  .then(response => response.json())
  .then(data => console.log(data));
```

---

## 🧳 Projeto 2 — Cadastro de Usuário com Validação e Consumo de API

### 🧬 Descrição

Aplicação web que implementa um **formulário completo de cadastro de usuário**, validando campos com **jQuery** e **expressões regulares**, além de integrar novamente com a **API ViaCEP** para preencher automaticamente os campos de endereço.

### ⚙️ Tecnologias Utilizadas

* HTML5
* CSS3
* Bootstrap 5
* JavaScript
* jQuery
* API ViaCEP

### 📌 Funcionalidades

* Campos: Nome, Sobrenome, E-mail, Senha, CEP, Rua, Bairro, Cidade, Estado, Número e Complemento
* Validação de e-mail com **expressões regulares (Regex)**
* Verificação de campos obrigatórios
* Preenchimento automático do endereço via CEP
* Estilização moderna e responsiva com **Bootstrap 5**

### 📚 Estrutura dos Arquivos JS

* `main.js` → responsável pelo consumo da API ViaCEP
* `validation.js` → responsável pela validação dos campos do formulário

---

## 🎯 Objetivos de Aprendizado

* Aplicar conceitos de **programação web** com HTML5, CSS e JavaScript
* Integrar **frameworks front-end** (Bootstrap e jQuery)
* Realizar consumo de **APIs REST** com JavaScript
* Implementar **validações de formulários** com expressões regulares
* Compreender boas práticas de estruturação e modularização de código

---

## 🖥️ Como Executar os Projetos

1. Clone este repositório:

   ```bash
   git clone git@github.com:luizmichel021/frameworksParaDesenvolvimentoSoftware.git
   ```
2. Abra o projeto no **NetBeans**.
3. Execute o arquivo `index.html` diretamente no navegador.
4. Para o projeto funcioar corretamente, garanta que há conexão com a internet para o consumo da API ViaCEP.

---

## 🏫 Instituição

**Universidade:** UNOPAR Anhanguera
**Curso:** Engenharia de Software
**Disciplina:** Frameworks para Desenvolvimento de Software
**Ano:** 2025

---

## ✨ Autor

👨‍💻 **Luiz Michel**
📍 Estudante de Engenharia de Software — UNOPAR Anhanguera
🔗 [github.com/luizmichel021](https://github.com/luizmichel021)

---

## 🖋️ Licença

Este projeto é de uso **acadêmico e educacional**, desenvolvido exclusivamente para fins didáticos dentro da disciplina *Frameworks para Desenvolvimento de Software*.
