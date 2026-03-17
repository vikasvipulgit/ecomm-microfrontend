import React, { useMemo } from 'react';
import faker from 'faker';

const generateProducts = (count = 12) => {
  return Array.from({ length: count }, (_, i) => ({
    id: faker.random.uuid(),
    name: faker.commerce.productName(),
    price: faker.commerce.price(),
    description: faker.lorem.sentence(),
    image: `https://picsum.photos/seed/${encodeURIComponent(i + Date.now())}/120/120`,
  }));
};

const ProductsApp = () => {
  const products = useMemo(() => generateProducts(12), []);

  return (
    <section style={{ padding: '20px', fontFamily: 'Arial, Helvetica, sans-serif' }}>
      <h2>Products (Remote)</h2>
      <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
        {products.map((product) => (
          <article
            key={product.id}
            style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '12px', display: 'flex', gap: '10px' }}
          >
            <img
              src={product.image}
              alt={product.name}
              width="120"
              height="120"
              style={{ borderRadius: '8px', objectFit: 'cover' }}
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/120?text=No+Image';
              }}
            />
            <div>
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{product.name}</h3>
              <p style={{ margin: '6px 0', color: '#444' }}>{product.description}</p>
              <strong>${product.price}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProductsApp;
