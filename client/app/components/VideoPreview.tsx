'use client'

import { motion } from 'framer-motion'
import { Video, Download, Play, Loader, FileVideo } from 'lucide-react'

interface VideoPreviewProps {
  videoUrl: string | null
  isGenerating: boolean
}

export default function VideoPreview({ videoUrl, isGenerating }: VideoPreviewProps) {
  const handleDownload = () => {
    if (videoUrl) {
      const link = document.createElement('a')
      link.href = videoUrl
      link.download = `ai-generated-video-${Date.now()}.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="card h-fit">
      <div className="flex items-center mb-4">
        <Video className="w-6 h-6 text-primary-500 mr-2" />
        <h2 className="text-2xl font-semibold text-gray-800">Video Preview</h2>
      </div>

      <div className="relative">
        {/* Loading State */}
        {isGenerating && (
          <motion.div 
            className="aspect-video bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-primary-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader className="w-12 h-12 text-primary-500 mb-4" />
            </motion.div>
            <h3 className="text-xl font-semibold text-primary-700 mb-2">Creating Your Video</h3>
            <p className="text-primary-600 text-center max-w-sm">
              Our AI is working its magic to transform your photos into an amazing video...
            </p>
            <div className="mt-4 flex space-x-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 bg-primary-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Video Player */}
        {videoUrl && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
              <video
                src={videoUrl}
                controls
                className="w-full h-full"
                poster="/api/placeholder/800/450"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            
            {/* Download Button */}
            <motion.button
              onClick={handleDownload}
              className="btn-primary w-full mt-4 flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-5 h-5" />
              <span>Download Video</span>
            </motion.button>
          </motion.div>
        )}

        {/* Empty State */}
        {!videoUrl && !isGenerating && (
          <motion.div 
            className="aspect-video bg-gray-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FileVideo className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Video Yet</h3>
            <p className="text-gray-500 text-center max-w-sm">
              Upload your photos, choose a theme, and describe your video to get started!
            </p>
          </motion.div>
        )}
      </div>

      {/* Instructions */}
      {!videoUrl && !isGenerating && (
        <motion.div 
          className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-semibold text-gray-800 mb-2">How it works:</h4>
          <ol className="text-sm text-gray-600 space-y-1">
            <li>1. Upload 2-10 photos you want in your video</li>
            <li>2. Select a theme that matches your occasion</li>
            <li>3. Describe the style and mood you want</li>
            <li>4. Click "Generate AI Video" and wait for the magic!</li>
          </ol>
        </motion.div>
      )}
    </div>
  )
}
