const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const ffmpeg = require('fluent-ffmpeg');
const sharp = require('sharp');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create necessary directories
const uploadsDir = path.join(__dirname, 'uploads');
const outputDir = path.join(__dirname, 'output');
const tempDir = path.join(__dirname, 'temp');

[uploadsDir, outputDir, tempDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Serve static files
app.use('/uploads', express.static(uploadsDir));
app.use('/output', express.static(outputDir));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 10 // Max 10 files
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed!'), false);
    }
  }
});

// Theme configurations
const themes = {
  birthday: {
    transitions: ['fade', 'slideLeft', 'slideRight', 'zoomIn'],
    colors: ['#FF6B9D', '#FFB74D', '#4FC3F7', '#81C784'],
    duration: 2.5,
    musicStyle: 'upbeat'
  },
  wedding: {
    transitions: ['fade', 'dissolve', 'heartShape'],
    colors: ['#F8BBD9', '#FFFFFF', '#FFD700', '#E1BEE7'],
    duration: 3.0,
    musicStyle: 'romantic'
  },
  anniversary: {
    transitions: ['fade', 'slideUp', 'crossFade'],
    colors: ['#FFCDD2', '#F8BBD9', '#FFE082', '#C8E6C9'],
    duration: 3.5,
    musicStyle: 'emotional'
  },
  indian_festival: {
    transitions: ['zoomIn', 'rotateIn', 'slideDown', 'fade'],
    colors: ['#FF5722', '#FFC107', '#4CAF50', '#E91E63', '#9C27B0'],
    duration: 2.0,
    musicStyle: 'traditional'
  },
  general: {
    transitions: ['fade', 'slideLeft', 'slideRight', 'zoomIn'],
    colors: ['#2196F3', '#4CAF50', '#FF9800', '#9C27B0'],
    duration: 2.5,
    musicStyle: 'versatile'
  }
};

// Helper function to resize and optimize images
async function processImage(imagePath, outputPath, width = 1920, height = 1080) {
  try {
    await sharp(imagePath)
      .resize(width, height, { 
        fit: 'cover', 
        position: 'center' 
      })
      .jpeg({ quality: 90 })
      .toFile(outputPath);
    return outputPath;
  } catch (error) {
    console.error('Error processing image:', error);
    throw error;
  }
}

// Helper function to create video from images
async function createVideoFromImages(images, theme, prompt, outputPath) {
  return new Promise((resolve, reject) => {
    const themeConfig = themes[theme] || themes.general;
    const imageDuration = themeConfig.duration;
    
    // Create ffmpeg command
    let command = ffmpeg();
    
    // Add images as input
    images.forEach(imagePath => {
      command = command.addInput(imagePath);
    });
    
    // Build complex filter for transitions and effects
    let filterComplex = '';
    let outputLabel = '[v0]';
    
    for (let i = 0; i < images.length; i++) {
      if (i === 0) {
        // First image setup
        filterComplex += `[${i}:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.5[v${i}];`;
      } else {
        // Add transition effects between images
        const transition = themeConfig.transitions[i % themeConfig.transitions.length];
        filterComplex += `[${i}:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.5,fade=t=out:st=${imageDuration-0.5}:d=0.5[v${i}];`;
        
        if (i === 1) {
          filterComplex += `[v0][v1]concat=n=2:v=1:a=0[concat${i}];`;
          outputLabel = `[concat${i}]`;
        } else {
          filterComplex += `${outputLabel}[v${i}]concat=n=2:v=1:a=0[concat${i}];`;
          outputLabel = `[concat${i}]`;
        }
      }
    }
    
    // Remove the last semicolon and add final output
    if (images.length > 1) {
      filterComplex = filterComplex.slice(0, -1);
    } else {
      outputLabel = '[v0]';
      filterComplex = filterComplex.slice(0, -1);
    }
    
    command
      .complexFilter(filterComplex, outputLabel.replace('[', '').replace(']', ''))
      .outputOptions([
        '-c:v libx264',
        '-pix_fmt yuv420p',
        '-crf 23',
        '-preset medium',
        '-movflags +faststart',
        `-r 30`,
        `-t ${images.length * imageDuration}`
      ])
      .output(outputPath)
      .on('start', (commandLine) => {
        console.log('FFmpeg started with command:', commandLine);
      })
      .on('progress', (progress) => {
        console.log('Processing: ' + Math.round(progress.percent) + '% done');
      })
      .on('end', () => {
        console.log('Video creation completed!');
        resolve(outputPath);
      })
      .on('error', (err) => {
        console.error('Error creating video:', err);
        reject(err);
      })
      .run();
  });
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Video Generator API is running' });
});

// Get available themes
app.get('/api/themes', (req, res) => {
  const themeList = Object.keys(themes).map(key => ({
    id: key,
    name: key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    config: themes[key]
  }));
  
  res.json({ themes: themeList });
});

// Generate video endpoint
app.post('/api/generate-video', upload.array('images', 10), async (req, res) => {
  try {
    const { theme = 'general', prompt = 'Create a beautiful video' } = req.body;
    const files = req.files;
    
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }
    
    if (files.length > 10) {
      return res.status(400).json({ error: 'Maximum 10 images allowed' });
    }
    
    console.log(`Generating video with ${files.length} images, theme: ${theme}`);
    console.log(`Prompt: ${prompt}`);
    
    // Generate unique ID for this video generation
    const videoId = uuidv4();
    const processingDir = path.join(tempDir, videoId);
    await fs.ensureDir(processingDir);
    
    // Process and optimize images
    const processedImages = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const processedPath = path.join(processingDir, `processed_${i}.jpg`);
      await processImage(file.path, processedPath);
      processedImages.push(processedPath);
    }
    
    // Create video
    const outputVideoPath = path.join(outputDir, `video_${videoId}.mp4`);
    await createVideoFromImages(processedImages, theme, prompt, outputVideoPath);
    
    // Clean up temporary files
    await fs.remove(processingDir);
    files.forEach(file => {
      fs.remove(file.path).catch(console.error);
    });
    
    // Send the video file
    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Disposition', `attachment; filename="ai-generated-video-${videoId}.mp4"`);
    
    const videoStream = fs.createReadStream(outputVideoPath);
    videoStream.pipe(res);
    
    videoStream.on('end', () => {
      // Clean up the generated video after sending (optional)
      setTimeout(() => {
        fs.remove(outputVideoPath).catch(console.error);
      }, 5 * 60 * 1000); // Remove after 5 minutes
    });
    
  } catch (error) {
    console.error('Error generating video:', error);
    res.status(500).json({ 
      error: 'Failed to generate video', 
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ error: 'Too many files. Maximum is 10 files.' });
    }
  }
  
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Video Generator Server running on port ${PORT}`);
  console.log(`📁 Uploads directory: ${uploadsDir}`);
  console.log(`📁 Output directory: ${outputDir}`);
  console.log(`🎬 Ready to generate amazing videos!`);
});

module.exports = app;
