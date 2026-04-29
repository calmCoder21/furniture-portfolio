export type Furniture = {
  id: string
  title: string
  description: string
  price: number
  created_at: string
}

export type FurnitureImage = {
  id: string
  furniture_id: string
  image_url: string
  public_id: string
}