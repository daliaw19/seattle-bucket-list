import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import BucketListRoad from '@/components/BucketListRoad';
import Header from '@/components/Header';
import SearchFilters from '@/components/SearchFilters';

export const dynamic = 'force-dynamic';

export default async function HomePage({
  searchParams,
}: {
  searchParams: { status?: string; season?: string; search?: string };
}) {
  const authenticated = await isAuthenticated();
  
  if (!authenticated) {
    redirect('/login');
  }

  // Build where clause
  const where: any = {};
  
  if (searchParams.status && searchParams.status !== 'all') {
    where.status = searchParams.status;
  }
  
  if (searchParams.season && searchParams.season !== 'all') {
    where.seasonBest = searchParams.season;
  }
  
  if (searchParams.search) {
    where.OR = [
      { title: { contains: searchParams.search} },
      { description: { contains: searchParams.search } },
      { location: { contains: searchParams.search } },
    ];
  }

  const items = await prisma.bucketListItem.findMany({
    where,
    orderBy: [
      { status: 'asc' },
      { createdAt: 'desc' },
    ],
    include: {
      _count: {
        select: {
          media: true,
          notes: true,
        },
      },
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-sand-50 via-sand-100 to-mountain-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-gradient mb-4">
            Our Seattle Bucket List
          </h1>
          <p className="text-xl md:text-2xl text-mountain-600 font-display">
            The adventure continues... 🏔️ 🌲 🌊
          </p>
        </div>

        {/* Search & Filters */}
        <SearchFilters
          initialStatus={searchParams.status}
          initialSeason={searchParams.season}
          initialSearch={searchParams.search}
        />

        {/* Road Timeline */}
        <BucketListRoad items={items} />

        {/* Empty State */}
        {items.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-6xl mb-4">🗺️</div>
            <h2 className="font-display text-2xl font-bold text-mountain-700 mb-2">
              No adventures found
            </h2>
            <p className="text-mountain-600 mb-6">
              Start planning your next Pacific Northwest adventure!
            </p>
            <a
              href="/items/new"
              className="btn btn-primary inline-flex items-center gap-2"
            >
              ✨ Add Your First Adventure
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
