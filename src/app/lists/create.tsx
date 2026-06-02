import { router, Stack } from 'expo-router';
import { useState } from 'react';

import {
  ColorPicker,
  ErrorState,
  FormField,
  IconPicker,
  PrimaryButton,
  ScreenContainer,
  ScreenHeader,
  Surface,
} from '@/components';
import { Box } from '@/components/ui/box';
import { listAccentColors, listIconOptions } from '@/constants/list-options';
import { useAsyncAction } from '@/hooks';
import { listsService } from '@/services';

export default function CreateTaskListScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [accentColor, setAccentColor] = useState(listAccentColors[0]);
  const [icon, setIcon] = useState(listIconOptions[0].value);
  const { error, loading, run } = useAsyncAction();

  const createList = async () => {
    const created = await run(() =>
      listsService.createTaskList({
        title: title.trim(),
        description: description.trim() || undefined,
      }),
    );

    if (created) {
      router.replace({
        pathname: '/lists/[id]',
        params: { id: created.id },
      });
    }
  };

  return (
    <ScreenContainer scroll>
      <Stack.Screen options={{ title: 'Create list' }} />

      <ScreenHeader
        title="New list"
        subtitle="Create a focused space for a class, project, or goal."
      />

      <Surface className="gap-6">
        <FormField
          label="List title"
          placeholder="e.g. Computer Science Finals"
          value={title}
          onChangeText={setTitle}
        />

        <FormField
          label="Description"
          placeholder="Notes about this collection..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={5}
          textAlignVertical="top"
          className="min-h-32 pt-4"
        />

        <ColorPicker
          label="Accent color"
          value={accentColor}
          colors={listAccentColors}
          onChange={setAccentColor}
        />

        <IconPicker
          label="Library icon"
          value={icon}
          options={listIconOptions}
          onChange={setIcon}
        />

        {error ? <ErrorState message={error} /> : null}

        <Box className="gap-3 pt-2">
          <PrimaryButton
            label="Create new list"
            loading={loading}
            disabled={!title.trim()}
            onPress={createList}
          />
          <PrimaryButton label="Cancel" variant="secondary" onPress={() => router.back()} />
        </Box>
      </Surface>
    </ScreenContainer>
  );
}
