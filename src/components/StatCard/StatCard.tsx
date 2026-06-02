import { Text } from '@/components/ui/text';
import { Surface } from '@/components/Surface';

type StatCardProps = {
  value: string | number;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Surface className="flex-1 p-4">
      <Text className="text-2xl font-extrabold text-slate-950">{value}</Text>
      <Text className="text-xs font-bold uppercase text-slate-500">{label}</Text>
    </Surface>
  );
}
