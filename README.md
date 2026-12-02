# Football Analyzer — protótipo de API

Projeto experimental de análise esportiva. O repositório atual contém uma API Express em TypeScript e conceitos de design para um dashboard de estatísticas de futebol.

## Implementado

- Rota `GET /` com identificação da API.
- Rota `GET /api/health` com status, horário e ambiente.
- Configuração de deploy para Vercel.

## Estrutura

- `index.ts`: aplicação Express exportada.
- `vercel.json`: configuração de deploy.
- `ideas.md`: conceitos visuais do dashboard.
- `package.json`: dependências e scripts.

## Preparação do ambiente

```bash
git clone https://github.com/TheLastRenato/football-analyzer.git
cd football-analyzer
pnpm install
```

Use Node.js 22.12+ e pnpm 10. Para testar o endpoint em ambiente configurado, consulte `/api/health`.

## Estado atual

O dashboard React, a coleta de estatísticas e as previsões estão no escopo conceitual, não confirmados como implementados. Os scripts de build referenciam arquivos de cliente e servidor ausentes na árvore atual; será necessário recuperar esses arquivos ou ajustar os scripts antes de executar o build completo. Não foi realizado teste de execução nesta revisão.
