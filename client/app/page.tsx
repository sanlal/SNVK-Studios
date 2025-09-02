'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Video, Sparkles, Download, Loader } from 'lucide-react'
import ImageUploader from './components/ImageUploader'
import ThemeSelector from './components/ThemeSelector'
import TextPrompt from './components/TextPrompt'
import VideoPreview from './components/VideoPreview'

export default function Home() {
  const [images, setImages] = useState<File[]>([])
  const [theme, setTheme] = useState('')
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null)

  const handleGenerateVideo = async () => {
    if (images.length === 0 || !theme || !prompt) {
      alert('Please upload images, select a theme, and add a description!')
      return
    }

    setIsGenerating(true)
    
    try {
      const formData = new FormData()
      images.forEach((image, index) => {
        formData.append(`images`, image)
      })
      formData.append('theme', theme)
      formData.append('prompt', prompt)

      const response = await fetch('http://localhost:5000/api/generate-video', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const blob = await response.blob()
        const videoUrl = URL.createObjectURL(blob)
        setGeneratedVideo(videoUrl)
      } else {
        throw new Error('Failed to generate video')
      }
    } catch (error) {
      console.error('Error generating video:', error)
      alert('Failed to generate video. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header 
        className="text-center py-12 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center mb-4">
          <Video className="w-10 h-10 text-primary-500 mr-3" />
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            AI Video Generator
          </h1>
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Transform your precious photos into stunning AI-generated videos. Perfect for birthdays, 
          weddings, anniversaries, and festive celebrations!
        </p>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input Section */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ImageUploader 
                images={images} 
                onImagesChange={setImages} 
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <ThemeSelector 
                selectedTheme={theme} 
                onThemeChange={setTheme} 
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <TextPrompt 
                prompt={prompt} 
                onPromptChange={setPrompt} 
              />
            </motion.div>

            <motion.button
              className={`btn-primary w-full text-xl py-4 flex items-center justify-center space-x-3 ${
                isGenerating || images.length === 0 || !theme || !prompt 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:scale-105'
              }`}
              onClick={handleGenerateVideo}
              disabled={isGenerating || images.length === 0 || !theme || !prompt}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isGenerating ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Generating Video...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  <span>Generate AI Video</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Right Column - Preview Section */}
          <motion.div
            className="lg:sticky lg:top-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <VideoPreview 
              videoUrl={generatedVideo} 
              isGenerating={isGenerating}
            />
          </motion.div>
        </div>
      </main>
    </div>
  )
}
