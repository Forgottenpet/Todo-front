import { Modal } from 'react-native';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { PrimaryButton } from '@/components/PrimaryButton';

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <Box className="flex-1 items-center justify-center bg-black/40 px-8">
        <Box className="w-full gap-5 rounded-3xl bg-white p-6">
          <Box className="items-center gap-3">
            <Box className="h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <Text className="text-xl font-bold text-red-600">!</Text>
            </Box>
            <Box className="gap-2">
              <Text className="text-center text-xl font-bold text-slate-950">{title}</Text>
              <Text className="text-center text-sm leading-5 text-slate-500">{message}</Text>
            </Box>
          </Box>

          <Box className="gap-3">
            <PrimaryButton
              label={confirmLabel}
              loading={loading}
              onPress={onConfirm}
              variant="danger"
            />
            <PrimaryButton label={cancelLabel} onPress={onCancel} variant="secondary" />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
