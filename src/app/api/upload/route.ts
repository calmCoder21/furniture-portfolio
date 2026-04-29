import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies()

    // 1. Initialize Supabase Server Client
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get: (name: string) => cookieStore.get(name)?.value,
        },
      }
    )

    // 2. 🔐 SECURE AUTH CHECK
    // We use getUser() here because it is more reliable for server-side validation
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized: Please log in again' },
        { status: 401 }
      )
    }

    // 3. 📦 Parse FormData
    const formData = await req.formData()
    const files = formData.getAll('files') as File[]

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      )
    }

    const uploadResults: any[] = []

    // 4. ☁️ Upload loop for Cloudinary
    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)

      const result = await new Promise<any>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { 
            folder: 'furniture',
            // Optional: You can add a tag with the user ID for better organization
            tags: [user.id] 
          },
          (error, result) => {
            if (error) reject(error)
            else resolve(result)
          }
        )
        uploadStream.end(buffer)
      })

      uploadResults.push({
        secure_url: result.secure_url,
        public_id: result.public_id,
      })
    }

    // 5. Return the array of URLs and IDs to the frontend
    return NextResponse.json(uploadResults)

  } catch (error) {
    console.error('Detailed Upload Error:', error)

    return NextResponse.json(
      { error: 'Server error during upload process' },
      { status: 500 }
    )
  }
}