'use client'

import { useState, useRef } from 'react'
import { Image, X, Upload } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (imageUrl: string) => void
  disabled?: boolean
}

export default function ImageUpload({ onImageSelect, disabled }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB')
      return
    }

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Upload image
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData
      })

      const result = await response.json()

      if (result.success) {
        onImageSelect(result.imageUrl)
        setPreview(null)
      } else {
        alert(result.error || 'Failed to upload image')
        setPreview(null)
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload image')
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (disabled || uploading) return

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleClick = () => {
    if (!disabled && !uploading) {
      fileInputRef.current?.click()
    }
  }

  const removePreview = () => {
    setPreview(null)
  }

  return (
    <div className="relative">
      <div
        className={`flex items-center justify-center p-2 rounded-lg border-2 border-dashed border-gray-600 cursor-pointer transition-colors ${
          disabled || uploading 
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:border-blue-500 hover:bg-gray-800'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={handleClick}
      >
        {preview ? (
          <div className="relative">
            <img 
              src={preview} 
              alt="Preview" 
              className="max-w-32 max-h-32 rounded-lg object-cover"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                removePreview()
              }}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
            >
              <X size={12} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            {uploading ? (
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            ) : (
              <Image size={24} />
            )}
            <span className="text-xs mt-1">
              {uploading ? 'Uploading...' : 'Click or drag image'}
            </span>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            handleFileSelect(file)
          }
        }}
        className="hidden"
        disabled={disabled || uploading}
      />
    </div>
  )
}
