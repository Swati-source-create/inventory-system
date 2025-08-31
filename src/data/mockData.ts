import { Product, Sale } from '@/types/inventory';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 99.99,
    stock: 25,
    category: 'Electronics',
    createdAt: '2024-08-25',
    updatedAt: '2024-08-30'
  },
  {
    id: '2', 
    name: 'Coffee Mug',
    price: 12.99,
    stock: 3,
    category: 'Kitchen',
    createdAt: '2024-08-20',
    updatedAt: '2024-08-28'
  },
  {
    id: '3',
    name: 'Notebook Set',
    price: 24.50,
    stock: 8,
    category: 'Office',
    createdAt: '2024-08-22',
    updatedAt: '2024-08-30'
  },
  {
    id: '4',
    name: 'Gaming Mouse',
    price: 79.99,
    stock: 2,
    category: 'Electronics',
    createdAt: '2024-08-18',
    updatedAt: '2024-08-29'
  },
  {
    id: '5',
    name: 'Water Bottle',
    price: 18.99,
    stock: 15,
    category: 'Kitchen',
    createdAt: '2024-08-15',
    updatedAt: '2024-08-25'
  }
];

export const mockSales: Sale[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Wireless Headphones',
    quantity: 5,
    totalPrice: 499.95,
    saleDate: '2024-08-30'
  },
  {
    id: '2',
    productId: '2',
    productName: 'Coffee Mug',
    quantity: 10,
    totalPrice: 129.90,
    saleDate: '2024-08-29'
  },
  {
    id: '3',
    productId: '3',
    productName: 'Notebook Set',
    quantity: 3,
    totalPrice: 73.50,
    saleDate: '2024-08-28'
  }
];

export const categories = ['Electronics', 'Kitchen', 'Office', 'Clothing', 'Sports'];