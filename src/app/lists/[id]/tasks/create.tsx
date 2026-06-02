import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
  DatePickerField,
  ErrorState,
  FormField,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  TagPill,
} from '@/components';
import { Box } from '@/components/ui/box';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { useCreateTask, useTaskListDetail } from '@/hooks';
import {
  mapTaskPriorityToApiPriority,
  normalizeDueDateForApi,
} from '@/services/mappers';
import type { TaskPriority } from '@/types';

const priorities: TaskPriority[] = ['low', 'medium', 'high'];

export default function CreateTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { list } = useTaskListDetail(id);
  const { create, error, loading } = useCreateTask(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [priority, setPriority] = useState<TaskPriority>('medium');

  const createTask = async () => {
    const created = await create({
      title: title.trim(),
      description: description.trim(),
      priority: mapTaskPriorityToApiPriority(priority),
      dueDate: normalizeDueDateForApi(dueDate),
    });

    if (!created) return;

    router.replace({
      pathname: '/lists/[id]',
      params: { id },
    });
  };

  return (
    <ScreenContainer scroll>
      <Stack.Screen options={{ title: 'Create task' }} />

      <ScreenHeader
        title="Create task"
        subtitle={list ? `Add a task to ${list.title}.` : 'Add a task to this list.'}
      />

      <Box className="gap-5">
        <FormField
          label="Task title"
          placeholder="e.g. Finish navigation flow"
          value={title}
          onChangeText={setTitle}
        />

        <FormField
          label="Description"
          placeholder="Notes about this task..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          className="min-h-32 pt-4"
        />

        <DatePickerField
          label="Due date"
          value={dueDate}
          minDate={new Date().toISOString().slice(0, 10)}
          onChange={setDueDate}
        />

        <Box className="gap-3">
          <Text className="text-xs font-bold uppercase text-slate-600">Priority</Text>
          <Box className="flex-row gap-2">
            {priorities.map((item) => (
              <Pressable
                key={item}
                onPress={() => setPriority(item)}
                className={`rounded-full px-4 py-2 ${
                  priority === item ? 'bg-blue-600' : 'bg-white'
                }`}>
                <Text
                  className={`text-sm font-bold ${
                    priority === item ? 'text-white' : 'text-slate-600'
                  }`}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </Box>
        </Box>

        <Box className="rounded-2xl bg-white p-4">
          <Text className="mb-2 text-xs font-bold uppercase text-slate-500">
            Linked list
          </Text>
          <TagPill label={list?.title ?? 'Current list'} color="#DBEAFE" />
        </Box>

        {error ? <ErrorState message={error} /> : null}

        <Box className="mt-4 gap-3">
          <PrimaryButton
            label="Create task"
            loading={loading}
            disabled={!title.trim() || !description.trim() || !dueDate.trim()}
            onPress={createTask}
          />
          <PrimaryButton label="Cancel" variant="secondary" onPress={() => router.back()} />
        </Box>
      </Box>
    </ScreenContainer>
  );
}
