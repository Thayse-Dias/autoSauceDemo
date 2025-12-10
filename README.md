AutoSauceDemo - Testes Automatizados com Cypress e Allure

https://img.shields.io/badge/Cypress-15.7.1-green
https://img.shields.io/badge/Allure-2.35.1-orange
https://img.shields.io/badge/Node.js-v22.12.0-blue

📋 Sobre o Projeto

Projeto de testes automatizados para o SauceDemo utilizando Cypress e Allure Reports. Inclui testes de responsividade, segurança, autenticação e geração de relatórios detalhados.

🚀 Instalação Rápida

Pré-requisitos:

- Node.js (v18 ou superior)

- npm ou yarn

Passos de Instalação
```bash
# 1. Clone o repositório ou inicialize um novo projeto
npm init -y

# 2. Instale as dependências
npm install

# 3. Instale o Cypress
npm install --save-dev cypress

# 4. Instale Allure Reports
npm install --save-dev @shelex/cypress-allure-plugin allure-commandline

# 5. Instale o rimraf para limpeza de arquivos
npm install --save-dev rimraf

# 6. Instale dependências adicionais
npm install --save-dev mocha mocha-allure-reporter
```
🏗️ Estrutura do Projeto
```text
autoSauceDemo/
├── cypress/
│   ├── e2e/
│   │   ├── pages/                    # Page Objects
│   │   │   ├── LoginPage.js
│   │   │   └── InventoryPage.js
│   │   ├── specs/                    # Arquivos de teste
│   │   │   ├── security-tests.cy.js  # Testes de segurança
│   │   │   └── responsive.cy.js      # Testes de responsividade
│   │   ├── fixtures/                 # Dados de teste
│   │   │   ├── example.json
│   │   │   └── test-data.json
│   │   ├── screenshots/              # Screenshots automáticos
│   │   └── videos/                   # Gravações das execuções
├── allure-results/                   # Dados brutos do Allure
├── allure-report/                    # Relatórios HTML gerados
├── cypress.config.js                 # Configuração do Cypress
├── allure.config.js                  # Configuração do Allure
└── package.json                      # Dependências e scripts
```
---
📱 Testes de Responsividade

- Desktop (1920x1080): Layout e funcionalidade

- Tablet (768x1024): Compatibilidade com tablets

- Mobile (375x667): Experiência mobile first

🛠️ Comandos Disponíveis

Execução de Testes
```bash
# Executar todos os testes
npm run test:all

# Executar testes específicos
npm run test:security          # Testes de segurança
npm run test:responsive        # Testes de responsividade

# Abrir Cypress em modo interativo
npm run test:open
```
---
Relatórios Allure
```bash
# Executar testes e gerar relatório completo
npm run test:allure:open

# Apenas limpar resultados anteriores
npm run allure:clear

# Gerar relatório a partir dos resultados
npm run allure:generate

# Abrir relatório no navegador
npm run allure:open

# Servir relatório temporário
npm run allure:serve
```
---
Comandos Combinados
```bash
# Fluxo completo para testes de segurança
npm run allure:clear
npm run test:security
npm run allure:generate
npm run allure:open

# Fluxo completo para testes de responsividade
npm run test:responsive:allure:open
```
---
Recursos Incluídos

✅ Screenshots automáticos em pontos-chave

✅ Vídeos de execução completa

✅ Steps detalhados para cada ação

✅ Tempo de execução por teste

✅ Histórico de execuções

✅ Filtragem por tags e severidade

---
Visualização
```bash
# Após executar os testes:
npm run allure:open

# Ou navegue até:
# ./allure-report/index.html
```

---
🧪 Por que Testar Responsividade?

Testes de responsividade garantem que seu aplicativo funcione perfeitamente em qualquer dispositivo:

Benefícios

- Experiência do Usuário - Evita abandono por layout quebrado

- Conversões - Botões funcionais em todas as telas = mais vendas

- SEO - Google prioriza sites responsivos

- Custos - Reduz retrabalho e suporte técnico

- Imagem Profissional - Demonstra cuidado com o cliente

- Testar responsividade não é opcional - é seguro para o negócio.

🔒 Importância dos Testes de Segurança

Testes de segurança protegem dados e garantem controle de acesso:

Benefícios

- Proteção de Contas - Previne uso indevido de sessões

- Experiência - Sessões que expiram corretamente

- Conformidade - Atende LGPD, GDPR e outras regulamentações

- Confiança - Usuários se sentem seguros

- Prevenção - Bloqueia tentativas de invasão

- Testes de segurança são sobre proteção, não apenas funcionalidade.

📈 Métricas e Indicadores

O relatório Allure fornece:

- Taxa de sucesso: Percentual de testes passando

- Tempo médio: Duração média dos testes

- Histórico: Tendências ao longo do tempo

- Flaky tests: Testes com comportamento inconsistente

- Coverage: Cobertura por funcionalidade

---

🤝 Contribuição

- Fork o projeto

- Crie uma branch para sua feature (git checkout -b feature/AmazingFeature)

- Commit suas mudanças (git commit -m 'Add some AmazingFeature')

- Push para a branch (git push origin feature/AmazingFeature)

- Abra um Pull Request

---

Automação de qualidade, resultados excepcionais. 🚀