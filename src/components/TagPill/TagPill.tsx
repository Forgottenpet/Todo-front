import { Text } from '@/components/ui/text';

type TagPillProps = {
  label: string;
  color?: string;
};

export function TagPill({ label, color = '#DBEAFE' }: TagPillProps) {
  return (
    <Text
      className="self-start rounded-full px-3 py-1 text-xs font-bold uppercase text-slate-700"
      style={{ backgroundColor: color }}>
      {label}
    </Text>
  );
}
