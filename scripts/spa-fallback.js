// O GitHub Pages não conhece as rotas do React Router (/explorar, /favoritos...).
// Copiar o index.html para 404.html faz qualquer rota abrir a SPA, que então
// mostra a página certa. Executado automaticamente ao final do "npm run build".
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html criado (fallback de rotas da SPA)');
