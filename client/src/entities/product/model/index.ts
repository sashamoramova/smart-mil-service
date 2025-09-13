export interface IProductRowData {
  article: string;
  name: string;
  price: number;
  quantity: number;
}

export interface IProduct extends IProductRowData {
  id: number;
  createdAt: string; // ISO string, приходит с сервера
}

export type ProductArrayType = IProduct[];