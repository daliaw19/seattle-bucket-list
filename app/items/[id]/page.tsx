import { redirect, notFound } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Header from '@/components/Header';
import ItemDetail from '@/components/ItemDetail';

export const dynamic = 'force-dynamic';

export default async function ItemDetailPage({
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
    include: {
      media: {
        orderBy: { createdAt: 'desc' },
      },
      notes: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sand-50 via-sand-100 to-mountain-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <ItemDetail item={item} />
      </main>
    </div>
  );
}
