import React from 'react';

const ItemList = () => {
  const items = [
    { id: 1, name: 'Laptop', price: '₹50,000' },
    { id: 2, name: 'Phone', price: '₹20,000' }
  ];

  const handleAdd = (name) => alert(name + " added to cart!");

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {items.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl transition">
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className="text-blue-600 font-bold text-lg mb-4">{item.price}</p>
            <button 
              onClick={() => handleAdd(item.name)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;