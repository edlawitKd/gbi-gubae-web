import React, { useState } from 'react'
import { XIcon, ImageIcon } from 'lucide-react'
import { User } from '../utils/types'
interface CreatePostModalProps {
  isOpen: boolean
  onClose: () => void
  onCreatePost: (newPost: any) => void
  currentUser: User
}
const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  onCreatePost,
  currentUser,
}) => {
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [imagePreview, setImagePreview] = useState('')
  if (!isOpen) return null
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!imageUrl.trim()) {
      alert('Please provide an image URL')
      return
    }
    const newPost = {
      id: Date.now().toString(),
      userId: currentUser.id,
      imageUrl: imageUrl.trim(),
      description: description.trim(),
      timestamp: Date.now(),
      likes: 0,
    }
    onCreatePost(newPost)
    onClose()
    setDescription('')
    setImageUrl('')
    setImagePreview('')
  }
  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value
    setImageUrl(url)
    setImagePreview(url)
  }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Create New Post</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <XIcon size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-4">
            <div className="flex items-center mb-4">
              <img
                src={currentUser.profilePicture}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover mr-3"
              />
              <span className="font-medium">{currentUser.name}</span>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={handleImageUrlChange}
                placeholder="Enter image URL"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800020]"
              />
            </div>
            {imagePreview && (
              <div className="mb-4 relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-md"
                  onError={() => setImagePreview('')}
                />
              </div>
            )}
            {!imagePreview && (
              <div className="mb-4 border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center">
                <ImageIcon size={48} className="text-gray-400 mb-2" />
                <p className="text-gray-500 text-center">
                  Enter an image URL above to preview
                </p>
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What's on your mind?"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#800020]"
              />
            </div>
          </div>
          <div className="p-4 border-t flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 mr-2 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#800020] text-white rounded-md hover:bg-[#600018]"
              disabled={!imageUrl.trim()}
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
export default CreatePostModal
