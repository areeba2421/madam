'use client';

import Link from 'next/link';
import { Button } from '@/components/Button';

export default function HomePage() {
  return (
    <section className="text-center py-12">
      <h1 className="text-4xl font-bold mb-6">Welcome to our store</h1>

      {/* Safe way to put custom Button inside Link */}
      <Link href="/products" legacyBehavior>
        <a>
          <Button>Shop Now</Button>
        </a>
      </Link>

      {/* Images Section */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <img
          src="nic.jpg"
          alt="Product 1"
          className="rounded-lg shadow-md w-full object-cover"
        />
        <img
          src="ad.jpg"
          alt="Product 2"
          className="rounded-lg shadow-md w-70 object-cover"
        />
      </div>
    </section>
  );
}
