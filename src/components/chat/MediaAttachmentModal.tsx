import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface MediaAttachmentModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectOption: (option: string) => void;
  theme?: 'whatsapp' | 'telegram' | 'cyber';
}

export const MediaAttachmentModal: React.FC<MediaAttachmentModalProps> = ({
  visible,
  onClose,
  onSelectOption,
  theme = 'whatsapp',
}) => {
  const attachments = [
    { id: 'gallery', label: 'Gallery', icon: 'images', color: '#8B5CF6' },
    { id: 'camera', label: 'Camera', icon: 'camera', color: '#EC4899' },
    { id: 'document', label: 'Document', icon: 'document-text', color: '#3B82F6' },
    { id: 'audio', label: 'Audio', icon: 'musical-notes', color: '#F59E0B' },
    { id: 'location', label: 'Location', icon: 'location', color: '#10B981' },
    { id: 'poll', label: 'Poll', icon: 'stats-chart', color: '#00F2FE' },
    { id: 'contact', label: 'Contact', icon: 'person', color: '#6366F1' },
    { id: 'secret', label: 'Secret Media', icon: 'eye-off', color: '#EF4444' },
  ];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.sheetContainer}>
              <GlassContainer variant="card" style={styles.glassSheet}>
                {/* Header */}
                <View style={styles.sheetHeader}>
                  <Text style={styles.sheetTitle}>Share Content</Text>
                  <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                    <Ionicons name="close" size={20} color="#FFF" />
                  </TouchableOpacity>
                </View>

                {/* Grid Options */}
                <View style={styles.grid}>
                  {attachments.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.gridItem}
                      onPress={() => {
                        onSelectOption(item.id);
                        onClose();
                      }}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.iconCircle, { backgroundColor: `${item.color}33`, borderColor: item.color }]}>
                        <Ionicons name={item.icon as any} size={24} color={item.color} />
                      </View>
                      <Text style={styles.itemLabel}>{item.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </GlassContainer>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  glassSheet: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  gridItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    marginBottom: 8,
  },
  itemLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});
