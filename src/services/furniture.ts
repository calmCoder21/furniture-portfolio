import { supabase } from '@/lib/supabaseClient'

export const createFurniture = async (
  title: string,
  description: string,
  price: number,
  images: { secure_url: string; public_id: string }[]
) => {
  // 1. Insert furniture
  const { data: furniture, error } = await supabase
    .from('furniture')
    .insert([{ title, description, price }])
    .select()
    .single()

  if (error) throw error

  // 2. Insert images
  const imageRecords = images.map((img) => ({
    furniture_id: furniture.id,
    image_url: img.secure_url,
    public_id: img.public_id,
  }))

  const { error: imageError } = await supabase
    .from('furniture_images')
    .insert(imageRecords)

  if (imageError) throw imageError

  return furniture
}