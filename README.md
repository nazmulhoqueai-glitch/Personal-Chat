# Personal Messaging App 💬

A secure, private messaging web application for personal communication with real-time chat and image sharing capabilities.

## Features ✨

- 🔐 **Private & Secure** - Only you and your partner can access
- 💬 **Real-time Messaging** - Instant message delivery
- 📸 **Image Sharing** - Upload and share images with drag & drop
- 📱 **Mobile Responsive** - Works perfectly on all devices
- ✅ **Read Receipts** - See when messages are read
- 🎨 **Dark Theme** - Beautiful black interface
- ⚡ **Fast & Lightweight** - Built with Next.js 14

## Tech Stack 🛠️

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **File Storage**: Supabase Storage
- **Deployment**: Vercel
- **Real-time**: Supabase Realtime

## Getting Started 🚀

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/personal-messaging-app.git
   cd personal-messaging-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up Supabase database**
   Run the SQL queries in `fix-database.sql` in your Supabase SQL Editor

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage 📱

1. **Choose your identity** - Select "Rasel" or "Sabrin"
2. **Get your unique URL** - Each person gets their own link
3. **Share your link** - Send your URL to your partner
4. **Start chatting** - Send messages and images instantly!

### URLs
- **Rasel's chat**: `yoursite.com/chat/rasel`
- **Sabrin's chat**: `yoursite.com/chat/sabrin`

## Deployment 🌐

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

3. **Set Environment Variables in Vercel**
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Project Structure 📁

```
personal-messaging-app/
├── src/
│   ├── app/
│   │   ├── chat/[user]/     # User-specific chat pages
│   │   ├── api/            # API routes
│   │   └── page.tsx        # Landing page
│   ├── components/
│   │   └── chat/           # Chat components
│   └── lib/
│       ├── supabase/       # Supabase client
│       └── types/          # TypeScript types
├── public/                 # Static assets
└── README.md
```

## Contributing 🤝

This is a personal project, but feel free to fork and modify for your own use!

## License 📄

MIT License - feel free to use this project for personal purposes.

## Support 💬

If you have any questions or issues, please open an issue on GitHub.

---

**Made with ❤️ for private communication**