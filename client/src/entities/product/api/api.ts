// import { type IServerResponse } from '@/shared/types';
import { type IProduct, type IProductRowData, type ProductArrayType } from '../model';
import { axiosInstance } from '@/shared/lib/axiosInstance';

export const PRODUCTS_ENDPOINT_PATH = '/products' as const;

export interface IProductsListResponse {
  data: ProductArrayType;
  total: number;
}

export class ProductApi {
  // Получить список товаров с пагинацией
  static async getProducts(page = 1, limit = 10): Promise<IProductsListResponse> {
    const response = await axiosInstance.get(PRODUCTS_ENDPOINT_PATH, {
      params: { page, limit },
    });
    return response.data;
  }

  // Получить товар по id
  static async getProductById(id: number): Promise<IProduct> {
    const response = await axiosInstance.get(`${PRODUCTS_ENDPOINT_PATH}/${id}`);
    return response.data;
  }

  // Создать товар
  static async createProduct(productData: IProductRowData): Promise<IProduct> {
    const response = await axiosInstance.post(PRODUCTS_ENDPOINT_PATH, productData);
    return response.data;
  }

  // Обновить товар
  static async updateProduct(id: number, productData: Partial<IProductRowData>): Promise<IProduct> {
    const response = await axiosInstance.put(`${PRODUCTS_ENDPOINT_PATH}/${id}`, productData);
    return response.data;
  }

  // Удалить товар
  static async deleteProduct(id: number): Promise<{ message: string }> {
    const response = await axiosInstance.delete(`${PRODUCTS_ENDPOINT_PATH}/${id}`);
    return response.data;
  }
}