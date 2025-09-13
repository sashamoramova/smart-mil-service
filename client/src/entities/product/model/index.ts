export interface IProductRowData {
  article: string;
  name: string;
  price: number | string; // исправлено: может быть числом или пустой строкой
  quantity: number | string; // исправлено: может быть числом или пустой строкой
}

export interface IProduct extends IProductRowData {
  id: number;
  createdAt: string; // ISO string, приходит с сервера
}

export type ProductArrayType = IProduct[];