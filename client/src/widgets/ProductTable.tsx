import React, { useState } from "react";
import type {
  ProductArrayType,
  IProduct,
  IProductRowData,
} from "../entities/product/model";
import ProductForm from "./ProductForm";
import { ProductApi } from "../entities/product/api/api";

const PAGE_SIZE = 3;

const ProductTable: React.FC = () => {
  const [products, setProducts] = useState<ProductArrayType>([]);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    setLoading(true);
    setError(null);
    ProductApi.getProducts()
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((e) => {
        console.log("Ошибка при загрузке товаров:", e);
        if (e.response) {
          console.log("Ответ сервера:", e.response);
        }
        setError("Ошибка загрузки товаров");
        setLoading(false);
      });
  }, []);

  const pageCount = Math.ceil(products.length / PAGE_SIZE);
  const paginated = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = async (id: number) => {
    try {
      await ProductApi.deleteProduct(id);
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      alert("Ошибка при удалении товара!");
      // Можно добавить обработку ошибки
    }
  };

  const handleAdd = () => {
    setEditProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product: IProduct) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleFormSubmit = async (data: IProductRowData) => {
    if (editProduct) {
      try {
        const updated = await ProductApi.updateProduct(editProduct.id, data);
        setProducts(
          products.map((p) => (p.id === editProduct.id ? updated : p))
        ); // исправлено!
      } catch (error) {
        alert("Ошибка при обновлении товара!");
      }
    } else {
      try {
        const created = await ProductApi.createProduct(data);
        setProducts([...products, created]);
      } catch (error) {
        alert("Ошибка при добавлении товара!");
      }
    }
    setShowForm(false);
    setEditProduct(null);
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">Загрузка товаров...</div>
    );
  }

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
                {error ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-8 text-center text-red-500 text-sm"
                    >
                      {error}
                    </td>
                  </tr>
                ) : paginated.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-8 text-center text-gray-400 text-sm"
                    >
                      Нет товаров
                    </td>
                  </tr>
                ) : (
                  paginated.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {product.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">
                        {product.article}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.price} ₽
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            className="text-orange-500 hover:text-orange-700 p-1 rounded"
                            title="Редактировать"
                            onClick={() => handleEdit(product)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-4 h-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L7.5 19.79l-4 1 1-4 14.362-14.303z"
                              />
                            </svg>
                          </button>
                          <button
                            className="text-red-500 hover:text-red-700 p-1 rounded"
                            title="Удалить"
                            onClick={() => handleDelete(product.id)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-4 h-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Пагинация */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-center items-center space-x-4">
            <button
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Назад
            </button>
            <span className="text-sm text-gray-600 font-medium">
              {page} / {pageCount}
            </span>
            <button
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              disabled={page === pageCount}
            >
              Вперед
            </button>
          </div>
        </div>
        {/* <div className="w-full h-20 bg-red-500 bg-opacity-50 flex items-center justify-center text-white font-bold">
          Тест: красный с прозрачностью 50%
        </div> */}

        {showForm && (
          <ProductForm
            initial={editProduct ?? undefined}
            onSubmit={handleFormSubmit}
            onClose={() => {
              setShowForm(false);
              setEditProduct(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ProductTable;
