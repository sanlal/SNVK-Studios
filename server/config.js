require('dotenv').config();

module.exports = {
  server: {
    port: process.env.PORT || 5000,
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
    maxFiles: parseInt(process.env.MAX_FILES) || 10,
  },
  
  video: {
    quality: parseInt(process.env.DEFAULT_VIDEO_QUALITY) || 23,
    framerate: parseInt(process.env.DEFAULT_FRAMERATE) || 30,
    resolution: {
      width: parseInt(process.env.DEFAULT_RESOLUTION_WIDTH) || 1920,
      height: parseInt(process.env.DEFAULT_RESOLUTION_HEIGHT) || 1080,
    },
  },
  
  ai: {
    runwayApiKey: process.env.RUNWAY_API_KEY,
    pikaApiKey: process.env.PIKA_API_KEY,
    openaiApiKey: process.env.OPENAI_API_KEY,
  },
  
  cleanup: {
    tempFileDelay: parseInt(process.env.TEMP_FILE_CLEANUP_DELAY) || 5 * 60 * 1000, // 5 minutes
  },
  
  // Theme-based music suggestions for future integration
  musicSuggestions: {
    birthday: ['happy-birthday', 'celebration', 'upbeat-pop'],
    wedding: ['wedding-march', 'romantic-ballad', 'love-song'],
    anniversary: ['romantic-piano', 'heartfelt-melody', 'love-ballad'],
    indian_festival: ['traditional-indian', 'bollywood-celebration', 'festive-drums'],
    general: ['uplifting', 'cinematic', 'feel-good'],
  },
};
