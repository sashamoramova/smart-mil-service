// import React, { useState } from 'react';
// import type { ProductArrayType, IProduct, IProductRowData } from '../entities/product/model';
// import ProductForm from './ProductForm';

// // Пример данных (заменить на fetch из API)
// const initialProducts: ProductArrayType = [
//   { id: 1, name: 'Хлеб', article: 'NB-001', price: 899, quantity: 5, createdAt: '' },
//   { id: 2, name: 'Молоко', article: 'ML-002', price: 1299, quantity: 12, createdAt: '' },
//   { id: 3, name: 'Сыр', article: 'SR-003', price: 2499, quantity: 8, createdAt: '' },
//   { id: 4, name: 'Яблоки', article: 'YB-004', price: 1599, quantity: 25, createdAt: '' },
//   { id: 5, name: 'Кофе', article: 'KF-005', price: 3299, quantity: 3, createdAt: '' },
// ];

// const PAGE_SIZE = 3;


// const ProductTable: React.FC = () => {
//   const [products, setProducts] = useState<ProductArrayType>(initialProducts);
//   const [page, setPage] = useState(1);
//   const [showForm, setShowForm] = useState(false);
//   const [editProduct, setEditProduct] = useState<IProduct | null>(null);

//   const pageCount = Math.ceil(products.length / PAGE_SIZE);
//   const paginated = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

//   const handleDelete = (id: number) => {
//     setProducts(products.filter(p => p.id !== id));
//   };

//   const handleAdd = () => {
//     setEditProduct(null);
//     setShowForm(true);
//   };

//   const handleEdit = (product: IProduct) => {
//     setEditProduct(product);
//     setShowForm(true);
//   };

//   const handleFormSubmit = (data: IProductRowData) => {
//     if (editProduct) {
//       setProducts(products.map(p => p.id === editProduct.id ? { ...p, ...data } : p));
//     } else {
//       const maxId = products.length ? Math.max(...products.map(p => p.id)) : 0;
//       setProducts([...products, { ...data, id: maxId + 1, createdAt: '' }]);
//     }
//     setShowForm(false);
//     setEditProduct(null);
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen py-8 px-4">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-3xl font-bold mb-8 text-gray-900 text-center">Учет товаров</h1>
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//           <div className="p-6 border-b border-gray-200">
//             <button
//               className="bg-gray-800 hover:bg-gray-900 text-white font-medium px-4 py-2 rounded-md transition-colors"
//               onClick={handleAdd}
//             >
//               Добавить товар
//             </button>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gray-50 border-b border-gray-200">
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">НАЗВАНИЕ</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">АРТИКУЛ</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ЦЕНА</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">КОЛИЧЕСТВО</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ДЕЙСТВИЯ</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {paginated.map((product) => (
//                   <tr key={product.id} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.id}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">{product.article}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.price} ₽</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.quantity}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <div className="flex space-x-2">
//                         <button
//                           className="text-orange-500 hover:text-orange-700 p-1 rounded"
//                           title="Редактировать"
//                           onClick={() => handleEdit(product)}
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L7.5 19.79l-4 1 1-4 14.362-14.303z" />
//                           </svg>
//                         </button>
//                         <button 
//                           className="text-gray-400 hover:text-red-600 p-1 rounded" 
//                           title="Удалить" 
//                           onClick={() => handleDelete(product.id)}
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//                           </svg>
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
//             <div className="flex items-center justify-center space-x-4">
//               <button
//                 className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 onClick={() => setPage(p => Math.max(1, p - 1))}
//                 disabled={page === 1}
//               >
//                 Назад
//               </button>
//               <span className="text-sm text-gray-700 font-medium">
//                 {page} / {pageCount}
//               </span>
//               <button
//                 className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//                 onClick={() => setPage(p => Math.min(pageCount, p + 1))}
//                 disabled={page === pageCount}
//               >
//                 Вперед
//               </button>
//             </div>
//           </div>
//           {showForm && (
//             <ProductForm
//               initial={editProduct ?? undefined}
//               onSubmit={handleFormSubmit}
//               onClose={() => { setShowForm(false); setEditProduct(null); }}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductTable;


import React, { useState } from 'react';
import type { ProductArrayType, IProduct, IProductRowData } from '../entities/product/model';
import ProductForm from './ProductForm';

// Пример данных
const initialProducts: ProductArrayType = [
  { id: 1, name: 'Хлеб', article: 'NB-001', price: 899, quantity: 5, createdAt: '' },
  { id: 2, name: 'Молоко', article: 'ML-002', price: 1299, quantity: 12, createdAt: '' },
  { id: 3, name: 'Сыр', article: 'SR-003', price: 2499, quantity: 8, createdAt: '' },
  { id: 4, name: 'Яблоки', article: 'YB-004', price: 1599, quantity: 25, createdAt: '' },
  { id: 5, name: 'Кофе', article: 'KF-005', price: 3299, quantity: 3, createdAt: '' },
];

const PAGE_SIZE = 3;

const ProductTable: React.FC = () => {
  const [products, setProducts] = useState<ProductArrayType>(initialProducts);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<IProduct | null>(null);

  const pageCount = Math.ceil(products.length / PAGE_SIZE);
  const paginated = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleAdd = () => {
    setEditProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product: IProduct) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleFormSubmit = (data: IProductRowData) => {
    if (editProduct) {
      setProducts(products.map(p => p.id === editProduct.id ? { ...p, ...data } : p));
    } else {
      const maxId = products.length ? Math.max(...products.map(p => p.id)) : 0;
      setProducts([...products, { ...data, id: maxId + 1, createdAt: '' }]);
    }
    setShowForm(false);
    setEditProduct(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Учет товаров</h1>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Заголовок с кнопкой */}
          <div className="px-6 py-4 bg-white border-b border-gray-200 flex justify-between items-center">
            <button
              onClick={handleAdd}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Добавить товар
            </button>
          </div>

          {/* Таблица */}
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">НАЗВАНИЕ</th>
                  <th className="px-6 py-3">АРТИКУЛ</th>
                  <th className="px-6 py-3">ЦЕНА</th>
                  <th className="px-6 py-3">КОЛИЧЕСТВО</th>
                  <th className="px-6 py-3">ДЕЙСТВИЯ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginated.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">{product.article}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.price} ₽</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          className="text-orange-500 hover:text-orange-700 p-1 rounded"
                          title="Редактировать"
                          onClick={() => handleEdit(product)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L7.5 19.79l-4 1 1-4 14.362-14.303z" />
                          </svg>
                        </button>
                        <button 
                          className="text-red-500 hover:text-red-700 p-1 rounded"
                          title="Удалить" 
                          onClick={() => handleDelete(product.id)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Пагинация */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-center items-center space-x-4">
            <button
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Назад
            </button>
            <span className="text-sm text-gray-600 font-medium">
              {page} / {pageCount}
            </span>
            <button
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setPage(p => Math.min(pageCount, p + 1))}
              disabled={page === pageCount}
            >
              Вперед
            </button>
          </div>
        </div>

        {showForm && (
          <ProductForm
            initial={editProduct ?? undefined}
            onSubmit={handleFormSubmit}
            onClose={() => { setShowForm(false); setEditProduct(null); }}
          />
        )}
      </div>
    </div>
  );
};

export default ProductTable;