# 🎬 AI Video Generator

Transform your precious photos into stunning AI-generated videos with custom themes for birthdays, weddings, anniversaries, and festive celebrations!

## ✨ Features

- **Multi-Photo Upload**: Upload up to 10 photos with drag-and-drop support
- **AI-Powered Themes**: Choose from predefined themes (Birthday, Wedding, Anniversary, Indian Festival, General)
- **Custom Descriptions**: Describe your video vision with detailed text prompts
- **Real-time Processing**: Watch as your video is generated with progress indicators
- **HD Quality**: Generate videos in 1920x1080 resolution at 30fps
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Instant Download**: Download your generated video immediately

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- FFmpeg installed on your system

#### Installing FFmpeg

**Windows:**
```bash
# Using Chocolatey
choco install ffmpeg

# Or download from https://ffmpeg.org/download.html
```

**macOS:**
```bash
# Using Homebrew
brew install ffmpeg
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install ffmpeg

# CentOS/RHEL
sudo yum install ffmpeg
```

### Installation

1. **Clone or extract the project**
   ```bash
   cd ai-video-generator
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend (Next.js) on http://localhost:3000
   - Backend (Express) on http://localhost:5000

## 📖 How to Use

1. **Upload Photos**: Drag and drop or click to upload 2-10 photos
2. **Choose Theme**: Select from Birthday, Wedding, Anniversary, Indian Festival, or General
3. **Describe Your Vision**: Write a detailed description of your desired video
4. **Generate**: Click "Generate AI Video" and wait for the magic!
5. **Download**: Once complete, download your video in HD quality

### Example Prompts

- *"Create a vibrant birthday video with cheerful music, colorful transitions, and celebration effects for my daughter's 5th birthday party"*
- *"Make a romantic wedding video with soft, elegant transitions, rose petals, and classical music showcasing our special day"*
- *"Design a festive Diwali video with traditional colors, sparkles, and Indian classical music celebrating our family traditions"*

## 🏗️ Project Structure

```
ai-video-generator/
├── client/                 # Next.js frontend
│   ├── app/
│   │   ├── components/     # React components
│   │   │   ├── ImageUploader.tsx
│   │   │   ├── ThemeSelector.tsx
│   │   │   ├── TextPrompt.tsx
│   │   │   └── VideoPreview.tsx
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
├── server/                 # Express.js backend
│   ├── uploads/           # Temporary image storage
│   ├── output/           # Generated videos
│   ├── temp/            # Processing workspace
│   ├── index.js         # Main server file
│   ├── config.js        # Configuration
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🎨 Themes

### 🎂 Birthday
- **Colors**: Pink, Orange, Blue, Green
- **Transitions**: Fade, Slide, Zoom effects
- **Duration**: 2.5 seconds per image
- **Style**: Fun, colorful, celebratory

### 💍 Wedding
- **Colors**: Pink, White, Gold, Purple
- **Transitions**: Fade, Dissolve, Heart shapes
- **Duration**: 3.0 seconds per image
- **Style**: Elegant, romantic, timeless

### 💕 Anniversary
- **Colors**: Red, Pink, Gold, Green
- **Transitions**: Fade, Slide up, Cross-fade
- **Duration**: 3.5 seconds per image
- **Style**: Warm, intimate, emotional

### 🪔 Indian Festival
- **Colors**: Orange, Yellow, Green, Pink, Purple
- **Transitions**: Zoom, Rotate, Slide effects
- **Duration**: 2.0 seconds per image
- **Style**: Vibrant, traditional, festive

### 🎉 General
- **Colors**: Blue, Green, Orange, Purple
- **Transitions**: Mixed transition effects
- **Duration**: 2.5 seconds per image
- **Style**: Versatile, modern, clean

## 🛠️ API Endpoints

### `GET /api/health`
Health check endpoint

### `GET /api/themes`
Returns available themes and their configurations

### `POST /api/generate-video`
Generate video from uploaded images
- **Body**: FormData with images, theme, and prompt
- **Response**: Video file (MP4)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MAX_FILE_SIZE=10485760
MAX_FILES=10
DEFAULT_VIDEO_QUALITY=23
DEFAULT_FRAMERATE=30
DEFAULT_RESOLUTION_WIDTH=1920
DEFAULT_RESOLUTION_HEIGHT=1080
TEMP_FILE_CLEANUP_DELAY=300000
```

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)

1. Build the client:
   ```bash
   cd client && npm run build
   ```

2. Deploy the `client` folder to your preferred hosting platform

### Backend (Railway/Heroku/DigitalOcean)

1. Ensure FFmpeg is installed on your server
2. Set environment variables
3. Deploy the `server` folder

## 🛡️ Security Features

- File type validation (images only)
- File size limits (10MB per image)
- Maximum file count limits (10 images)
- Temporary file cleanup
- CORS protection
- Input sanitization

## 🔮 Future Enhancements

- [ ] Integration with AI video generation services (RunwayML, Pika Labs)
- [ ] Background music selection and integration
- [ ] Advanced transition effects and animations
- [ ] Text overlay and title cards
- [ ] Batch processing for multiple videos
- [ ] User accounts and video history
- [ ] Custom branding and watermarks
- [ ] Social media optimization (different aspect ratios)

## 📄 License

MIT License - feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🐛 Troubleshooting

### Common Issues

1. **FFmpeg not found**
   - Ensure FFmpeg is installed and added to your system PATH
   - Restart your terminal/command prompt after installation

2. **Port already in use**
   - Change the PORT in your .env file
   - Kill any existing processes on ports 3000 and 5000

3. **File upload fails**
   - Check file size (max 10MB per image)
   - Ensure files are in supported formats (JPEG, PNG, GIF, WebP)
   - Check maximum file count (10 images max)

4. **Video generation takes too long**
   - Reduce image sizes before upload
   - Use fewer images (2-5 recommended for faster processing)
   - Check server logs for specific errors

## 📧 Support

For support and questions, please open an issue in the project repository.

---

**Enjoy creating amazing videos with AI! 🎬✨**
