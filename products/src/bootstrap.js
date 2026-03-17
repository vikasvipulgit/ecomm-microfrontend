import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductsApp from './ProductsApp';

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<ProductsApp />);
}
