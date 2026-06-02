import { Text } from '@/components/ui/text';
import { Surface } from '@/components/Surface';

type MetadataCardProps = {
  label: string;
  value: string;
};

export function MetadataCard({ label, value }: MetadataCardProps) {
  return (
    <Surface className="p-4">
      <Text className="mb-1 text-xs font-bold uppercase text-slate-500">{label}</Text>
      <Text className="text-base font-bold text-slate-950">{value}</Text>
    </Surface>
  );
}
