import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { CollectionDetailView } from "@/components/CollectionDetailView";
import {
  PORTFOLIO_ITEMS,
  getCollectionBySlug,
  getRelatedCollections,
} from "@/data/homeViewData";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCollectionBySlug(slug);
  if (!item) {
    return { title: "Collection Not Found | Home View Karachi" };
  }

  return {
    title: `${item.title} (${item.category}) | Home View Karachi`,
    description: `${item.description} Installed in ${item.neighborhood}. ${item.specifications.startingPricePkr}.`,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionPageProps) {
  const { slug } = await params;
  const item = getCollectionBySlug(slug);

  if (!item) {
    notFound();
  }

  const related = getRelatedCollections(slug, 3);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EF] dark:bg-[#1C1613]">
      <Navbar />
      <main className="flex-1">
        <CollectionDetailView item={item} related={related} />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
