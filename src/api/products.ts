import { Product } from '@/types/product'
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
})

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const res = await apiClient.get('/products')
    return res.data
  } catch (error) {
    throw error
  }
}
