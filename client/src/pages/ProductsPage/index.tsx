import React from 'react';
import ProductTable from '../../widgets/ProductTable';

const ProductsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <ProductTable />
    </div>
  );
};

export default ProductsPage;
