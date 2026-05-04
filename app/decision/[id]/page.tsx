import { decisions } from '../../data/mockData';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DecisionPage({ params }: Props) {
  const { id } = await params;

  const decision = decisions.find(d => d.id === id);

  if (!decision) return notFound();

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{decision.title}</h1>

      <p className="text-gray-500 mb-2">📍 {decision.city}</p>

      <p className="text-gray-500 mb-4">📅 {decision.date}</p>

      <p className="text-gray-800 leading-relaxed">{decision.content}</p>
    </main>
  );
}
