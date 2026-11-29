# NExuS Finance Dashboard

Painel financeiro pessoal com visual futurista em tema escuro (*glassmorphism* + acentos neon), gráficos interativos com **ApexCharts** e gestão completa de receitas, despesas, cartões de crédito, dívidas recorrentes, metas e relatórios exportáveis.

🔗 **Demonstração online:** https://rogerinhoam.github.io/nexus-finance-dashboard/

## 📸 Prévia

![Prévia da interface](./docs/preview.png)

---

## ✨ Funcionalidades

- **Modo Demonstração automático (`localStorage`)**: funciona 100% no navegador sem necessidade de backend ou cadastro prévio, já populado com lançamentos, cartões, metas e recorrências realistas.
- **Dashboard interativo**: cartões de resumo (Receita Total, Despesa Total, Saldo Atual, Total Guardado em Metas) e gráficos dinâmicos via **ApexCharts** (rosca de Despesas por Categoria e barras de Receitas vs. Despesas).
- **Gestão de Transações**: cadastro, edição, exclusão, filtro por mês/fatura de cartão, exportação em **CSV** e geração de **Relatório Detalhado** pronto para impressão/PDF.
- **Cartões de Crédito**: controle de dia de fechamento e vencimento com cálculo automático do mês da fatura.
- **Dívidas Recorrentes**: acompanhamento de assinaturas/parcelamentos e lançamento automático mensal.
- **Metas Financeiras**: criação, edição, exclusão e adição rápida de fundos com barra de progresso.
- **Personalização de Interface**: renomeie rótulos principais diretamente na aba de Configurações.
- **Integração opcional com Supabase**: suporte preparado para conexão com projeto próprio via `config.js`.

---

## 🚀 Como usar localmente

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (ou sirva com qualquer servidor estático, como `npx serve .`).
3. O sistema iniciará automaticamente no **Modo Demonstração** usando dados fictícios salvos no `localStorage`.
4. Caso queira restaurar os dados iniciais de exemplo a qualquer momento, clique em **Restaurar Demo** no cabeçalho do painel.

### Conectando ao Supabase (opcional)

1. Copie `config.example.js` para `config.js`.
2. Preencha `supabaseUrl` e `supabaseAnonKey` com as chaves públicas do seu projeto Supabase.
3. Importe `<script src="./config.js"></script>` antes do `<script type="module">` no `index.html`.

> **Nota de segurança:** o arquivo `config.js` está listado no `.gitignore` para evitar o envio acidental de credenciais privadas.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** & **CSS3** (Glassmorphism, animações e tema dark)
- **Tailwind CSS** (via CDN)
- **ApexCharts** (gráficos responsivos interativos)
- **JavaScript ES6+** (`localStorage` + camada opcional `@supabase/supabase-js`)

---

## 📄 Licença

Este projeto está licenciado sob a licença **MIT** — veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
