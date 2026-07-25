import React, { useEffect, useState } from 'react';
import { Modal, View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '@/mock/chatData';

interface StoryViewerModalProps {
  story: Story | null;
  visible: boolean;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

const { width } = Dimensions.get('window');

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  story,
  visible,
  onClose,
  onNext,
  onPrev,
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || !story) {
      setProgress(0);
      return;
    }

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval);
          if (onNext) onNext();
          return 1;
        }
        return prev + 0.05;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [visible, story]);

  if (!story) return null;

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.container}>
        {/* Progress Bar Container */}
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
        </View>

        {/* Top User Info Bar */}
        <View style={styles.topHeader}>
          <Image source={{ uri: story.avatar }} style={styles.avatar} />
          <View style={styles.headerTextCol}>
            <Text style={styles.userName}>{story.user}</Text>
            <Text style={styles.userTime}>{story.timestamp}</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Story Media Container */}
        <View style={styles.mediaContainer}>
          <Image source={{ uri: story.mediaUrl }} style={styles.mediaImage} resizeMode="cover" />

          {story.textCaption && (
            <View style={styles.captionGlass}>
              <Text style={styles.captionText}>{story.textCaption}</Text>
            </View>
          )}
        </View>

        {/* Tap areas for prev/next */}
        <TouchableOpacity style={styles.tapLeft} onPress={onPrev} activeOpacity={1} />
        <TouchableOpacity style={styles.tapRight} onPress={onNext} activeOpacity={1} />

        {/* Bottom Reply Bar */}
        <View style={styles.bottomReplyBar}>
          <View style={styles.replyInputGlass}>
            <Text style={styles.replyPlaceholder}>Reply to {story.user}...</Text>
          </View>
          <TouchableOpacity style={styles.heartBtn}>
            <Ionicons name="heart-outline" size={26} color="#25D366" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.heartBtn}>
            <Ionicons name="paper-plane-outline" size={24} color="#00F2FE" />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(5, 10, 20, 0.95)',
    justifyContent: 'space-between',
    paddingTop: 45,
    paddingBottom: 25,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    marginHorizontal: 16,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00F2FE',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    zIndex: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#00F5A0',
  },
  headerTextCol: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  userTime: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
  },
  closeBtn: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
  },
  mediaContainer: {
    flex: 1,
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  captionGlass: {
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    padding: 16,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  captionText: {
    color: '#FFF',
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
  tapLeft: {
    position: 'absolute',
    left: 0,
    top: 100,
    bottom: 100,
    width: width * 0.3,
    zIndex: 5,
  },
  tapRight: {
    position: 'absolute',
    right: 0,
    top: 100,
    bottom: 100,
    width: width * 0.7,
    zIndex: 5,
  },
  bottomReplyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
    zIndex: 10,
  },
  replyInputGlass: {
    flex: 1,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  replyPlaceholder: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
  },
  heartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
