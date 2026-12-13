import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/api';
import BookingFlow from './BookingFlow';

export default async function Booking({ params }: { params: Promise<{ number: string }> }) {
  const { number: id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return <BookingFlow key={product.id} product={product} />;
}
