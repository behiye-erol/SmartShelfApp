import axios from "axios"
import { Shelf } from "../types/Shelf"

const API_URL = "https://localhost:5001/api/shelves"

export interface ShelfResponse {
  data: Shelf[]
  totalCount: number
}

export const getShelves = async (
  page: number,
  pageSize: number,
  search?: string,
  zoneType?: string
): Promise<ShelfResponse> => {

  const response = await axios.get(API_URL, {
    params: {
      page,
      pageSize,
      search,
      zoneType
    }
  })

  return response.data
}

export const createShelf = async (shelf: Shelf) => {
  return axios.post(API_URL, shelf)
}

export const updateShelf = async (id:number, shelf:Shelf) => {
  return axios.put(`${API_URL}/${id}`, shelf)
}

export const deleteShelf = async (id:number) => {
  return axios.delete(`${API_URL}/${id}`)
}