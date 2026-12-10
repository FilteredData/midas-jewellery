import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/Header/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  collections,
  collectionSlugs,
  getCollection,
} from "@/data/collections";

import styles from "./page.module.css";

type CollectionPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export function generateStaticParams() {
  return collectionSlugs.map((category) => ({
    category,
  }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const collection = getCollection(category);

  if (!collection) {
    return {};
  }

  return {
    title: collection.title,
    description: collection.description,
  };
}

export default async function CollectionPage({
  params,
}: CollectionPageProps) {
  const { category } = await params;

  const collection = getCollection(category);

  if (!collection) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className={styles.main}>
        <Container>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{collection.title}</span>
          </nav>

          <header className={styles.hero}>
            <div>
              <p className={styles.eyebrow}>
                MIDAS COLLECTION
              </p>

              <h1>{collection.title}</h1>
            </div>

            <p className={styles.description}>
              {collection.description}
            </p>
          </header>

          <nav
            className={styles.collectionNav}
            aria-label="Jewellery collections"
          >
            {collectionSlugs.map((slug) => {
              const item = collections[slug];
              const isActive = slug === category;

              if (isActive) {
                return (
                  <span
                    key={slug}
                    className={`${styles.collectionLink} ${styles.activeCollection}`}
                    aria-current="page"
                  >
                    {item.title}
                  </span>
                );
              }

              return (
                <Link
                  key={slug}
                  href={`/collections/${slug}`}
                  className={styles.collectionLink}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <div className={styles.count}>
            {collection.products.length} pieces
          </div>

          <div className={styles.grid}>
            {collection.products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                image={product.image}
                href={product.href}
              />
            ))}
          </div>

          <section className={styles.etsy}>
            <p>Discover more from Midas</p>

            <a href="#">
              Shop the full collection on Etsy
              <span aria-hidden="true">↗</span>
            </a>
          </section>
        </Container>
      </main>

      <Footer />
    </>
  );
}