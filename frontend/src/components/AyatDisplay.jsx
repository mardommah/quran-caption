import { AyatBlock } from './AyatBlock';

export function AyatDisplay({ ayatList, matchedId, confidence }) {
  return (
    <div className="space-y-4">
      {ayatList.map((ayat) => (
        <AyatBlock
          key={ayat.id}
          ayat={ayat}
          isActive={ayat.id === matchedId}
          confidence={confidence}
        />
      ))}
    </div>
  );
}
