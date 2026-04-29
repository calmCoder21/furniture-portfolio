import { supabase } from '@/lib/supabaseClient'

/**
 * Fetches all furniture items with their associated images
 * Used for the main gallery grid page
 */
export const getFurnitureWithImages = async () => {
  const { data, error } = await supabase
    .from('furniture')
    .select(`
      id,
      title,
      description,
      price,
      created_at,
      furniture_images (
        id,
        image_url
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching gallery:', error.message)
    throw error
  }

  return data
}

/**
 * Fetches a single furniture item by its ID
 * Used for the dynamic [id] details page
 */
export const getFurnitureById = async (id: string) => {
  if (!id || id === 'undefined') return null;

  const { data, error } = await supabase
    .from('furniture')
    .select(`
      id,
      title,
      description,
      price,
      furniture_images (
        id,
        image_url
      )
    `)
    .eq('id', id)
    .single();

  if (error) {
    console.error("Supabase Error:", error.message);
    return null;
  }

  return data;
};