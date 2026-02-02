import { redirect, notFound } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Header from '@/components/Header';
import ItemForm from '@/components/ItemForm';

export default async function EditItemPage({
  params,
}: {
  params: { id: string };
}) {
  const authenticated = await isAuthenticated();
  
  if (!authenticated) {
    redirect('/login');
  }

  const item = await prisma.bucketListItem.findUnique({
    where: { id: params.id },
  });

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sand-50 via-sand-100 to-mountain-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-4xl font-bold text-gradient mb-2">
            ✏️ Edit Adventure
          </h1>
          <p className="text-lg text-mountain-600">
            Update the details for "{item.title}"
          </p>
        </div>

        <div className="card animate-slide-up">
          <ItemForm item={item} isEdit />
        </div>
      </main>
    </div>
  );
}
