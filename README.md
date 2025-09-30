# YourKeys

A modern, secure API key management platform built with Next.js and Supabase. Designed for developers and teams who need enterprise-grade security for their API keys.

## 🚀 Features

- **Military-Grade Encryption**: AES-256 encryption with zero-knowledge architecture
- **Usage Analytics**: Track API usage patterns and monitor key performance
- **Lightning Fast**: Built on modern infrastructure with global CDN
- **Team Collaboration**: Share and manage API keys across your development team
- **Real-time Monitoring**: Get instant alerts for key usage and security events
- **Compliance Ready**: SOC 2 Type II compliant with audit trails

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **Authentication**: NextAuth.js
- **Database**: Supabase PostgreSQL
- **Styling**: Tailwind CSS with custom design system

## 📋 Prerequisites

- Node.js 18+ 
- Supabase account
- Git

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd yourkeys-manager
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [Supabase](https://supabase.com)
   - Run the SQL script in `sql/create_api_keys_table.sql` to create the required tables

4. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

5. **Run the development server**
   ```bash
   yarn dev
   # or
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── api-keys/          # API key management pages
│   └── protected/         # Protected routes
├── components/            # Reusable UI components
│   └── auth/              # Authentication components
├── features/              # Feature-specific modules
├── shared/                # Shared utilities and components
├── core/                  # Core business logic
├── lib/                   # Utility libraries
└── types/                 # TypeScript type definitions
```

## 🔐 Security Features

- **Zero-Knowledge Architecture**: We never see your actual API keys
- **End-to-End Encryption**: All data encrypted with AES-256
- **Secure Key Storage**: Keys stored with military-grade encryption
- **Access Controls**: Role-based access control (RBAC)
- **Audit Logging**: Complete audit trail of all actions
- **Compliance**: SOC 2 Type II compliant

## 🎨 Design System

The application uses a modern design system with:
- **Color Palette**: Indigo and cyan gradients for primary actions
- **Typography**: Geist font family for clean, modern text
- **Components**: Consistent, accessible UI components
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📊 API Documentation

The API endpoints are documented in the `/api` directory:

- `GET /api/api-keys` - List all API keys
- `POST /api/api-keys` - Create a new API key
- `PUT /api/api-keys/[id]` - Update an API key
- `DELETE /api/api-keys/[id]` - Delete an API key
- `GET /api/validate-key` - Validate an API key

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.yourkeysmanager.com](https://docs.yourkeysmanager.com)
- **Email**: support@yourkeysmanager.com
- **Discord**: [Join our community](https://discord.gg/yourkeysmanager)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database powered by [Supabase](https://supabase.com/)
- Authentication by [NextAuth.js](https://next-auth.js.org/)

---

**YourKeys Manager** - Secure API key management for the modern developer.