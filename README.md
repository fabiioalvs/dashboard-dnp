# Dashboard DNP - Análise de Impressões

Dashboard moderno para análise de dados de impressão da DNP.

## Funcionalidades

- 📊 **Análise Completa**: Visualize estatísticas de impressões, pedidos, receita e tempo médio
- 🏪 **Filtro por Loja**: Selecione entre Grande Circular, Nova Cidade e Studio 5
- 📅 **Filtro por Data**: Filtre dados por período específico
- 📁 **Upload de XML**: Carregue arquivos XML de relatório diretamente
- 🌓 **Modo Claro/Escuro**: Alterne entre temas com um clique
- 📱 **Design Responsivo**: Interface moderna usando shadcn/ui e Tailwind CSS

## Tecnologias

- **Vite**: Build tool rápido e moderno
- **React 19**: Framework UI
- **TypeScript**: Type safety
- **Tailwind CSS**: Estilização utilitária
- **shadcn/ui**: Componentes UI modernos
- **date-fns**: Manipulação de datas
- **lucide-react**: Ícones

## Como Usar

1. **Instalar dependências** (se necessário):
   ```bash
   npm install
   ```

2. **Iniciar servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acessar aplicação**:
   - Abra http://localhost:5179 no navegador

4. **Carregar dados**:
   - Clique em "Upload XML" para carregar um arquivo de relatório
   - Ou coloque arquivos XML na pasta `BASE/<nome-loja>/relatorio-*.xml`

5. **Filtrar dados**:
   - Selecione uma loja específica no dropdown
   - Defina período usando os campos de data início e fim
   - Os dados serão filtrados automaticamente


## Build para Produção

```bash
npm run build
npm run preview
```

## Modo Escuro/Claro

Clique no ícone de sol/lua no canto superior direito para alternar entre os temas.
A preferência é salva no localStorage.
