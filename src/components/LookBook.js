import React from 'react';

export default function LookBook() {
  const banners = [1, 2, 3, 4, 5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

  return (
    <div style={{ margin: 0, padding: 0 }}>
      <h2 className="text-center my-4">LookBook</h2>
      {banners.map((num) => (
        <div key={num} style={{ marginBottom: '20px' }}>
          <img
            src={`/images/Banner/banner${num}.jpg`}
            alt={`Banner ${num}`}
            style={{
              width: '100%',
              display: 'block',
              borderRadius: 0,
              boxShadow: 'none',
              objectFit: 'cover'
            }}
          />
        </div>
      ))}
    </div>
  );
}
