import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import Header from '@/components/Header';

export default async function SettingsPage() {
  const authenticated = await isAuthenticated();
  
  if (!authenticated) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sand-50 via-sand-100 to-mountain-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-4xl font-bold text-gradient mb-2">
            ⚙️ Settings
          </h1>
          <p className="text-lg text-mountain-600">
            Manage your bucket list configuration
          </p>
        </div>

        <div className="space-y-6">
          {/* Password Section */}
          <div className="card animate-slide-up">
            <h2 className="font-display text-2xl font-bold text-mountain-800 mb-4">
              Password
            </h2>
            <p className="text-mountain-600 mb-4">
              To change your password, update the <code className="px-2 py-1 bg-sand-200 rounded text-sm">APP_PASSWORD</code> environment variable and restart the application.
            </p>
            <div className="p-4 bg-mountain-50 border-2 border-mountain-200 rounded-lg text-sm">
              <p className="font-medium mb-2">Current password is set via:</p>
              <code className="text-forest-700">APP_PASSWORD</code> in your <code>.env</code> file
            </div>
          </div>

          {/* Unsplash API Section */}
          <div className="card animate-slide-up animate-delay-100">
            <h2 className="font-display text-2xl font-bold text-mountain-800 mb-4">
              Unsplash API (Optional)
            </h2>
            <p className="text-mountain-600 mb-4">
              Add your Unsplash API key to enable inspiration images for bucket list items.
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium mb-2">Steps to get your API key:</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-mountain-700">
                  <li>Visit <a href="https://unsplash.com/developers" target="_blank" rel="noopener noreferrer" className="text-forest-600 hover:underline">unsplash.com/developers</a></li>
                  <li>Create a free account or sign in</li>
                  <li>Register a new application</li>
                  <li>Copy your Access Key</li>
                  <li>Add it to your <code className="px-1 bg-sand-200 rounded">.env</code> file as <code className="px-1 bg-sand-200 rounded">UNSPLASH_ACCESS_KEY</code></li>
                  <li>Restart the application</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Data Export Section */}
          <div className="card animate-slide-up animate-delay-200">
            <h2 className="font-display text-2xl font-bold text-mountain-800 mb-4">
              Data Export
            </h2>
            <p className="text-mountain-600 mb-4">
              Your data is stored in a SQLite database located at:
            </p>
            <div className="p-4 bg-sand-100 rounded-lg mb-4">
              <code className="text-sm text-mountain-800">prisma/dev.db</code>
            </div>
            <p className="text-sm text-mountain-600">
              You can back up this file to preserve all your bucket list data, media references, and notes.
              Use Prisma Studio to view and export your data: <code className="px-1 bg-sand-200 rounded">npm run db:studio</code>
            </p>
          </div>

          {/* About Section */}
          <div className="card animate-slide-up animate-delay-300">
            <h2 className="font-display text-2xl font-bold text-mountain-800 mb-4">
              About
            </h2>
            <div className="space-y-2 text-mountain-700">
              <p><strong>Version:</strong> 1.0.0</p>
              <p><strong>Tech Stack:</strong> Next.js, TypeScript, Prisma, SQLite, TailwindCSS</p>
              <p className="pt-4 text-mountain-600 italic">
                Built with ❤️ for capturing Pacific Northwest adventures
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
