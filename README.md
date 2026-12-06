# ✦ Luz & Equilíbrio

Sistema de gestão para quem atende com práticas holísticas e tarô. Reúne clientes, agenda, atendimentos, financeiro e recibos em uma única página, sem instalação e sem login.

## Funcionalidades

- **Painel:** atendimentos do mês, valor recebido, total a receber e valores em atraso, além da agenda de hoje, aniversariantes e contas a pagar.
- **Clientes:** cadastro com dados pessoais e ficha de acolhimento (o que traz, histórico de saúde, o que busca), busca por nome e registro de consentimento (LGPD).
- **Agenda:** atendimentos avulsos ou repetidos por várias semanas, com link para o Google Agenda.
- **Registro de atendimento:** técnicas usadas, escala de 0 a 10 de como o cliente chegou e saiu, relato, tarefa para casa e valor.
- **Financeiro:** resumo de entrou, saiu e sobrou, controle de despesas e cobrança pelo WhatsApp com chave Pix.
- **Recibos:** numerados, gerados a partir dos atendimentos pagos.
- **Aniversariantes:** lista do mês com mensagem de parabéns pelo WhatsApp.
- **Minhas técnicas:** lista editável das práticas que você usa.
- **Meu perfil:** nome, título e chave Pix usados na saudação, nos recibos e nas cobranças.

## Como usar

Não precisa instalar nada. Basta abrir o `index.html` no navegador.

Para publicar:

- **GitHub Pages:** em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
- **Vercel:** importe o repositório em *Add New → Project*. Não há build a configurar.

## Tecnologias

HTML, CSS e JavaScript puros, em um único arquivo. Sem dependências, frameworks ou servidor.

- Layout responsivo: menu lateral no computador e menu hambúrguer no celular.
- Tema claro e escuro automático, conforme a configuração do aparelho.

## Onde ficam os dados

Os dados são guardados no `localStorage` do navegador. Isso significa que:

- ficam **somente no aparelho e no navegador** em que foram cadastrados;
- limpar os dados do navegador **apaga tudo**;
- não há sincronização entre dispositivos nem backup automático.

> **Atenção:** esta versão não tem login nem criptografia. Para uso com fichas reais de clientes, o ideal é conectar a um banco de dados com autenticação e criptografia, em conformidade com a LGPD.

## Estrutura

```
.
├── index.html   # aplicação completa (HTML, CSS e JS)
└── README.md
```

## Próximos passos

- Leituras de tarô (pergunta, baralho, tiragem e cartas por posição)
- Panorama da Sessão em PDF
- Banco de dados com login e backup

## Autor

Desenvolvido por Lucas ([@lucasmechinha123](https://github.com/lucasmechinha123)).
