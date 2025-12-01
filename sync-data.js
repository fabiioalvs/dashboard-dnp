import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stores = ['grandecircular', 'novacidade', 'studio5'];

console.log('Sincronizando arquivos XML das lojas...\n');

stores.forEach(store => {
  const sourcePath = path.join(__dirname, 'BASE', store);
  const destPath = path.join(__dirname, 'public', 'data', store);

  // Criar pasta de destino se não existir
  if (!fs.existsSync(destPath)) {
    fs.mkdirSync(destPath, { recursive: true });
  }

  // Verificar se a pasta source existe
  if (!fs.existsSync(sourcePath)) {
    console.log(`⚠️  Pasta ${store} não encontrada em BASE/`);
    return;
  }

  // Copiar todos os arquivos XML
  const files = fs.readdirSync(sourcePath).filter(f => f.endsWith('.xml'));

  if (files.length === 0) {
    console.log(`⚠️  Nenhum arquivo XML encontrado em ${store}`);
  } else {
    files.forEach(file => {
      const source = path.join(sourcePath, file);
      const dest = path.join(destPath, file);
      fs.copyFileSync(source, dest);
      console.log(`✓ ${store}/${file} copiado`);
    });
  }
});

console.log('\n✅ Sincronização concluída!');
