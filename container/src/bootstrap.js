import React, { Suspense, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

const ProductsApp = React.lazy(() => import('products/ProductsApp'));

function App() {
  const angularRootRef = useRef(null);
  const [productsData, setProductsData] = useState([]);
  const [dealsData, setDealsData] = useState([]);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([import('products/data'), import('angularApp/data')])
      .then(([productsModule, angularModule]) => {
        if (!active) return;
        setProductsData(productsModule.getProducts());
        setDealsData(angularModule.getDeals());
      })
      .catch((err) => {
        if (!active) return;
        setErrors((prev) => [...prev, String(err)]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let cleanup;
    if (!angularRootRef.current) return undefined;
    import('angularApp/mount')
      .then(({ mount }) => mount(angularRootRef.current))
      .then((dispose) => {
        cleanup = dispose;
      })
      .catch((err) => {
        setErrors((prev) => [...prev, String(err)]);
      });
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h1>Container App (Host)</h1>
      <p>This is the shell. It pulls data from React and Angular remotes.</p>

      {errors.length > 0 && (
        <div style={{ background: '#fee', border: '1px solid #f99', padding: 12, borderRadius: 6 }}>
          <strong>Remote errors:</strong>
          <ul>
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <section style={{ marginTop: 16 }}>
        <h2>Products data (from React remote)</h2>
        <ul>
          {productsData.map((p) => (
            <li key={p.id}>
              {p.name} - {p.price}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 16 }}>
        <h2>Deals data (from Angular remote)</h2>
        <ul>
          {dealsData.map((d) => (
            <li key={d.id}>
              {d.title} - {d.price}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Products UI (React remote)</h2>
        <Suspense fallback={<div>Loading products module...</div>}>
          <ProductsApp />
        </Suspense>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Deals UI (Angular remote)</h2>
        <div ref={angularRootRef} />
      </section>
    </div>
  );
}

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);
root.render(<App />);
