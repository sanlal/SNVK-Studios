'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Lightbulb } from 'lucide-react'

interface TextPromptProps {
  prompt: string
  onPromptChange: (prompt: string) => void
}

const examplePrompts = [
  "Create a heartwarming birthday video with cheerful music and colorful transitions",
  "Make a romantic wedding video with soft, elegant effects and love-themed elements",
  "Design a vibrant Indian festival video celebrating Diwali with traditional colors",
  "Create an anniversary video showcasing our beautiful journey together",
  "Make a fun family celebration video with joyful moments and happy music"
]

export default function TextPrompt({ prompt, onPromptChange }: TextPromptProps) {
  const [showExamples, setShowExamples] = useState(false)
  
  const handleExampleClick = (example: string) => {
    onPromptChange(example)
    setShowExamples(false)
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <MessageCircle className="w-6 h-6 text-primary-500 mr-2" />
        <h2 className="text-2xl font-semibold text-gray-800">Describe Your Video</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Tell us what kind of video you want to create
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Describe your video... For example: 'Create a beautiful birthday video with vibrant colors, happy music, and celebration effects for my daughter's 5th birthday party'"
            className="input-field min-h-[120px] resize-none"
            maxLength={500}
          />
          <div className="flex justify-between mt-2">
            <p className="text-xs text-gray-500">
              Be specific about mood, style, music, and special elements you want
            </p>
            <span className={`text-xs ${prompt.length > 450 ? 'text-red-500' : 'text-gray-500'}`}>
              {prompt.length}/500
            </span>
          </div>
        </div>

        {/* Example Prompts */}
        <div>
          <button
            onClick={() => setShowExamples(!showExamples)}
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            <Lightbulb className="w-4 h-4" />
            <span>{showExamples ? 'Hide' : 'Show'} Example Prompts</span>
          </button>
          
          {showExamples && (
            <motion.div
              className="mt-3 space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {examplePrompts.map((example, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  className="block w-full text-left p-3 bg-gray-50 hover:bg-primary-50 border border-gray-200 hover:border-primary-200 rounded-lg text-sm text-gray-700 hover:text-primary-700 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  "{example}"
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Tips */}
        <motion.div 
          className="bg-blue-50 border border-blue-200 rounded-lg p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-medium text-blue-800 mb-2 flex items-center">
            <Lightbulb className="w-4 h-4 mr-1" />
            Pro Tips
          </h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Mention the occasion (birthday, wedding, festival, etc.)</li>
            <li>• Describe the mood (happy, romantic, energetic, peaceful)</li>
            <li>• Specify music style (upbeat, classical, traditional, modern)</li>
            <li>• Include special effects you want (transitions, colors, animations)</li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
