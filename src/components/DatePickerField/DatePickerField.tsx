import { useMemo, useState } from 'react';
import { Modal } from 'react-native';

import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { PrimaryButton } from '@/components/PrimaryButton';

type DatePickerFieldProps = {
  label: string;
  value: string;
  minDate?: string;
  onChange: (value: string) => void;
};

const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getMonthLabel(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function getMonthDays(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const blanks = Array.from({ length: firstDay.getDay() }, () => null);
  const days = Array.from({ length: daysInMonth }, (_, index) => {
    return new Date(year, month, index + 1);
  });

  return [...blanks, ...days];
}

export function DatePickerField({
  label,
  value,
  minDate = toDateKey(new Date()),
  onChange,
}: DatePickerFieldProps) {
  const [visible, setVisible] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => {
    return value ? new Date(`${value}T00:00:00`) : new Date();
  });

  const min = useMemo(() => new Date(`${minDate}T00:00:00`), [minDate]);
  const selected = value ? new Date(`${value}T00:00:00`) : null;
  const days = getMonthDays(visibleMonth);
  const isCurrentMinMonth =
    visibleMonth.getFullYear() === min.getFullYear() &&
    visibleMonth.getMonth() === min.getMonth();

  const changeMonth = (amount: number) => {
    setVisibleMonth((current) => {
      return new Date(current.getFullYear(), current.getMonth() + amount, 1);
    });
  };

  const selectDate = (date: Date) => {
    if (date < min) return;
    onChange(toDateKey(date));
    setVisible(false);
  };

  return (
    <Box className="gap-2">
      <Text className="text-xs font-bold uppercase text-slate-600">{label}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setVisible(true)}
        className="min-h-14 justify-center rounded-2xl border border-slate-200 bg-white px-4">
        <Text className="text-base text-slate-950">{value || 'Select date'}</Text>
      </Pressable>

      <Modal transparent visible={visible} animationType="fade" onRequestClose={() => setVisible(false)}>
        <Box className="flex-1 justify-center bg-black/30 px-6">
          <Box className="gap-4 rounded-3xl bg-white p-5">
            <Box className="flex-row items-center justify-between">
              <Pressable
                disabled={isCurrentMinMonth}
                onPress={() => changeMonth(-1)}
                className={`rounded-full px-3 py-2 ${isCurrentMinMonth ? 'opacity-30' : ''}`}>
                <Text className="text-lg font-bold text-blue-600">{'<'}</Text>
              </Pressable>

              <Text className="text-lg font-extrabold text-slate-950">
                {getMonthLabel(visibleMonth)}
              </Text>

              <Pressable onPress={() => changeMonth(1)} className="rounded-full px-3 py-2">
                <Text className="text-lg font-bold text-blue-600">{'>'}</Text>
              </Pressable>
            </Box>

            <Box className="flex-row">
              {dayLabels.map((day) => (
                <Box key={day} className="flex-1 items-center py-2">
                  <Text className="text-xs font-bold text-slate-400">{day}</Text>
                </Box>
              ))}
            </Box>

            <Box className="flex-row flex-wrap">
              {days.map((day, index) => {
                if (!day) {
                  return <Box key={`blank-${index}`} className="w-[14.2857%] p-1" />;
                }

                const disabled = day < min;
                const selectedDay = selected && toDateKey(day) === toDateKey(selected);

                return (
                  <Box key={toDateKey(day)} className="w-[14.2857%] p-1">
                    <Pressable
                      disabled={disabled}
                      onPress={() => selectDate(day)}
                      className={`h-10 items-center justify-center rounded-full ${
                        selectedDay ? 'bg-blue-600' : disabled ? 'bg-slate-50' : 'bg-blue-50'
                      }`}>
                      <Text
                        className={`text-sm font-bold ${
                          selectedDay
                            ? 'text-white'
                            : disabled
                              ? 'text-slate-300'
                              : 'text-slate-700'
                        }`}>
                        {day.getDate()}
                      </Text>
                    </Pressable>
                  </Box>
                );
              })}
            </Box>

            <PrimaryButton label="Cancel" variant="secondary" onPress={() => setVisible(false)} />
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}
