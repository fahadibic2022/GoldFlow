import imageCompression from 'browser-image-compression'

export interface CompressOptions {
  maxSizeMB?: number
  maxWidthOrHeight?: number
  useWebWorker?: boolean
}

const defaultOptions: CompressOptions = {
  maxSizeMB: 0.5, // Maximum size in MB
  maxWidthOrHeight: 1200, // Maximum width or height
  useWebWorker: true,
}

export async function compressAndConvertToBase64(
  file: File,
  options: CompressOptions = {}
): Promise<string> {
  try {
    const compressionOptions = { ...defaultOptions, ...options }
    
    // Compress the image
    const compressedFile = await imageCompression(file, compressionOptions)
    
    // Convert to base64
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const base64String = reader.result as string
        resolve(base64String)
      }
      reader.onerror = (error) => reject(error)
      reader.readAsDataURL(compressedFile)
    })
  } catch (error) {
    console.error('Error compressing image:', error)
    throw new Error('Failed to compress image')
  }
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload a JPEG, PNG, or WebP image.',
    }
  }

  // Check file size (before compression, allow up to 10MB)
  const maxSize = 10 * 1024 * 1024 // 10MB
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size is too large. Please upload an image smaller than 10MB.',
    }
  }

  return { valid: true }
}

