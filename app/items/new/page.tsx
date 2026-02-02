import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import Header from '@/components/Header';
import ItemForm from '@/components/ItemForm';

export default async function NewItemPage() {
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
            ✨ New Adventure
          </h1>
          <p className="text-lg text-mountain-600">
            Add a new bucket list item to your Seattle adventures
          </p>
        </div>

        <div className="card animate-slide-up">
          <ItemForm />
        </div>
      </main>
    </div>
  );
}
