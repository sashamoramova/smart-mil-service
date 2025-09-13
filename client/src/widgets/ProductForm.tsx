import React, { useState } from "react";
import type { IProductRowData } from "../entities/product/model";

interface ProductFormProps {
  initial?: IProductRowData;
  onSubmit: (data: IProductRowData) => void;
  onClose: () => void;
}

const defaultState: IProductRowData = {
  name: "",
  article: "",
  price: "",
  quantity: "",
};

const ProductForm: React.FC<ProductFormProps> = ({
  initial,
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState<IProductRowData>(initial || defaultState);
  const [errors, setErrors] = useState<
    Partial<Record<keyof IProductRowData, string>>
  >({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!form.name.trim()) errs.name = "Название обязательно";
    if (!form.article.trim()) errs.article = "Артикул обязателен";
    if (typeof form.price === "number" && form.price < 0)
      errs.price = "Цена не может быть отрицательной";
    if (typeof form.quantity === "number" && form.quantity < 0)
      errs.quantity = "Количество не может быть отрицательным";
    if (form.price === 0) errs.price = "Цена обязательна";
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]:
        name === "price" || name === "quantity"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit(form);
    }
  };

  return (
    <div className="fixed inset-0  bg-black bg-opacity-50  flex items-center justify-center z-50">
    {/* <div
      id="modal"
      className="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    > */}
    {/* <div>ghv</div>
    <div className="w-full h-20 bg-red-500 bg-opacity-50 flex items-center justify-center text-white font-bold">
  Тест: красный с прозрачностью 50%
</div> */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md"
        >
          <h3 className="text-xl font-bold mb-4">
            {initial ? "Редактировать товар" : "Добавить товар"}
          </h3>
          <div className="mb-3">
            <label className="block mb-1 font-medium">Название</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full border rounded px-3 py-2 focus:outline-none ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
              autoFocus
            />
            {errors.name && (
              <div className="text-red-500 text-xs mt-1">{errors.name}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium">Артикул</label>
            <input
              name="article"
              value={form.article}
              onChange={handleChange}
              className={`w-full border rounded px-3 py-2 focus:outline-none ${
                errors.article ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.article && (
              <div className="text-red-500 text-xs mt-1">{errors.article}</div>
            )}
          </div>
          <div className="mb-3">
            <label className="block mb-1 font-medium">Цена</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              className={`w-full border rounded px-3 py-2 focus:outline-none ${
                errors.price ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.price && (
              <div className="text-red-500 text-xs mt-1">{errors.price}</div>
            )}
          </div>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Количество</label>
            <input
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              className={`w-full border rounded px-3 py-2 focus:outline-none ${
                errors.quantity ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.quantity && (
              <div className="text-red-500 text-xs mt-1">{errors.quantity}</div>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Сохранить
            </button>
          </div>
        </form>
      {/* </div> */}
    </div>
  );
};

export default ProductForm;
