import { Star } from 'lucide-react';
import type { Review } from '@/types';
import { miscApi } from '@/services/api';
import { RatingStars, SectionHeading, EmptyState, Spinner } from '@/components/ui/Shared';
import { fmtDate } from '@/utils/format';
import { useEffect, useState } from 'react';

export default function FarmerReviews() {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  useEffect(() => { miscApi.reviews().then(setReviews); }, []);
  if (!reviews) return <Spinner />;
  const mine = reviews.filter((r) => ['p01', 'p04', 'p07'].includes(r.productId));

  return (
    <div>
      <SectionHeading title="Customer Reviews" subtitle="What buyers say about your produce." />
      {mine.length === 0 ? (
        <EmptyState icon={<Star size={24} />} title="No reviews yet" body="Reviews appear after customers receive your products." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {mine.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800">{r.customerName}</p>
                <span className="text-xs text-gray-400">{fmtDate(r.createdAt)}</span>
              </div>
              <RatingStars rating={r.rating} size={13} />
              <p className="mt-2 text-sm text-gray-600">{r.comment}</p>
              <p className="mt-1 text-xs text-gray-400">on {r.productName}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
