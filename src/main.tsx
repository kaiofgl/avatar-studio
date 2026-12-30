import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { db } from './db';
import { PRESETS, presetToAvatar } from './lib/presets';
import './styles.css';

// Primeira visita: começa com alguns avatares prontos em vez de um painel vazio.
db.on('populate', (tx) => {
  const exemplos = PRESETS.filter((p) => ['Renata Alves', 'Kenji Oliveira', 'Dona Cida', 'André Martins'].includes(p.data.name));
  return tx.table('avatars').bulkAdd(exemplos.map(presetToAvatar));
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
