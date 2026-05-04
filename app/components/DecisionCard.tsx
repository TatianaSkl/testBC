import Link from 'next/link';
import { Decision } from '../types/decision';
import { getTypeColor } from '../utils/typeColors';

type Props = {
  decision: Decision;
};

export default function DecisionCard({ decision }: Props) {
  return (
    <Link href={`/decision/${decision.id}`}>
      <div className="border-b border-[#dbdde9] p-8 hover:shadow-lg transition cursor-pointer bg-white">
        <span
          className={`inline-block text-xs px-3 py-1 rounded-full font-medium mb-2 ${getTypeColor(decision.title)}`}
        >
          {decision.title}
        </span>
        <h2 className="text-lg font-semibold mb-2">{decision.description}</h2>
        <div className="flex">
          <p className="text-sm text-gray-500 mr-2">📍 {decision.city}</p>
          <p className="text-sm text-gray-500">📅 {decision.date}</p>
        </div>
      </div>
    </Link>
  );
}
