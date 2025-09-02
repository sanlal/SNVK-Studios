'use client'

import { motion } from 'framer-motion'
import { Cake, Heart, Gift, Sparkles as SparklesIcon } from 'lucide-react'

interface ThemeSelectorProps {
  selectedTheme: string
  onThemeChange: (theme: string) => void
}

const themes = [
  {
    id: 'birthday',
    name: 'Birthday Celebration',
    description: 'Fun and colorful with birthday elements, balloons, and confetti',
    icon: Cake,
    gradient: 'from-pink-400 to-purple-500',
    color: 'pink'
  },
  {
    id: 'wedding',
    name: 'Wedding Romance',
    description: 'Elegant and romantic with soft transitions and wedding themes',
    icon: Heart,
    gradient: 'from-rose-400 to-red-500',
    color: 'rose'
  },
  {
    id: 'anniversary',
    name: 'Anniversary Love',
    description: 'Warm and intimate celebrating your special moments together',
    icon: Heart,
    gradient: 'from-amber-400 to-orange-500',
    color: 'amber'
  },
  {
    id: 'indian_festival',
    name: 'Indian Festival',
    description: 'Vibrant and colorful celebrating Indian festivals like Diwali, Holi',
    icon: SparklesIcon,
    gradient: 'from-yellow-400 to-red-500',
    color: 'yellow'
  },
  {
    id: 'general',
    name: 'General Celebration',
    description: 'Versatile theme perfect for any special occasion or memory',
    icon: Gift,
    gradient: 'from-blue-400 to-purple-500',
    color: 'blue'
  }
]

export default function ThemeSelector({ selectedTheme, onThemeChange }: ThemeSelectorProps) {
  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <SparklesIcon className="w-6 h-6 text-primary-500 mr-2" />
        <h2 className="text-2xl font-semibold text-gray-800">Choose Your Theme</h2>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        {themes.map((theme, index) => {
          const Icon = theme.icon
          const isSelected = selectedTheme === theme.id
          
          return (
            <motion.button
              key={theme.id}
              onClick={() => onThemeChange(theme.id)}
              className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                isSelected
                  ? 'border-primary-500 bg-primary-50 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md bg-white'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${theme.gradient}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold text-lg mb-1 ${
                    isSelected ? 'text-primary-700' : 'text-gray-800'
                  }`}>
                    {theme.name}
                  </h3>
                  <p className={`text-sm ${
                    isSelected ? 'text-primary-600' : 'text-gray-600'
                  }`}>
                    {theme.description}
                  </p>
                </div>
                {isSelected && (
                  <motion.div
                    className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </motion.div>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>
      
      {selectedTheme && (
        <motion.div 
          className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          <p className="text-green-700 text-sm">
            ✅ Great choice! Your video will be styled with the {themes.find(t => t.id === selectedTheme)?.name} theme.
          </p>
        </motion.div>
      )}
    </div>
  )
}
