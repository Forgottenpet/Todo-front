import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
  ColorPicker,
  ConfirmDialog,
  EmptyState,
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
import { useAsyncAction, useTaskListDetail } from '@/hooks';
import { listsService } from '@/services';

export default function EditTaskListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { error: loadError, list, loading: loadingList, load } = useTaskListDetail(id);
  const { error, loading, run } = useAsyncAction();
  const [deleteVisible, setDeleteVisible] = useState(false);

  const [title, setTitle] = useState(list?.title ?? '');
  const [description, setDescription] = useState(list?.description ?? '');
  const [accentColor, setAccentColor] = useState(
    list?.accentColor ?? listAccentColors[0],
  );
  const [icon, setIcon] = useState(list?.icon ?? listIconOptions[0].value);

  useEffect(() => {
    if (!list) return;

    setTitle(list.title);
    setDescription(list.description ?? '');
    setAccentColor(list.accentColor);
    setIcon(list.icon ?? listIconOptions[0].value);
  }, [list]);

  if (loadingList) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'Loading list' }} />
      </ScreenContainer>
    );
  }

  if (!list) {
    return (
      <ScreenContainer>
        <Stack.Screen options={{ title: 'List not found' }} />
        <Box className="flex-1 justify-center">
          <EmptyState
            title="List not found"
            message={loadError ?? 'This list does not exist or you do not have access to it.'}
            actionLabel={loadError ? 'Try again' : 'Go home'}
            onActionPress={loadError ? load : () => router.replace('/(tabs)')}
          />
        </Box>
      </ScreenContainer>
    );
  }

  const saveList = async () => {
    await run(() =>
      listsService.updateTaskList(list.id, {
        title: title.trim(),
        description: description.trim() || undefined,
      }),
    );

    router.replace({
      pathname: '/lists/[id]',
      params: { id: list.id },
    });
  };

  const deleteList = async () => {
    await run(() => listsService.deleteTaskList(list.id));
    setDeleteVisible(false);
    router.replace('/(tabs)');
  };

  return (
    <ScreenContainer scroll>
      <Stack.Screen options={{ title: 'Edit list' }} />

      <ScreenHeader title="Edit list" subtitle="Adjust the collection details." />

      <Surface className="gap-6">
        <FormField
          label="List title"
          placeholder="List title"
          value={title}
          onChangeText={setTitle}
        />

        <FormField
          label="Description"
          placeholder="Description"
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
            label="Save changes"
            loading={loading}
            disabled={!title.trim()}
            onPress={saveList}
          />
          <PrimaryButton
            label="Delete list"
            variant="danger"
            onPress={() => setDeleteVisible(true)}
          />
          <PrimaryButton label="Cancel" variant="secondary" onPress={() => router.back()} />
        </Box>
      </Surface>

      <ConfirmDialog
        visible={deleteVisible}
        title="Delete list?"
        message="This will delete the list and its tasks when backend delete is connected."
        confirmLabel="Delete list"
        loading={loading}
        onConfirm={deleteList}
        onCancel={() => setDeleteVisible(false)}
      />
    </ScreenContainer>
  );
}
