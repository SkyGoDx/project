import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CallLog } from '@/mock/chatData';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface CallsFeedProps {
  calls: CallLog[];
  theme?: 'whatsapp' | 'telegram' | 'cyber';
  onMakeCall?: (name: string, video: boolean) => void;
}

export const CallsFeed: React.FC<CallsFeedProps> = ({ calls, theme = 'whatsapp', onMakeCall }) => {
  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Quick Action Glass Card */}
      <GlassContainer variant="card" style={styles.quickCallCard}>
        <View style={styles.quickCallRow}>
          <View style={[styles.linkIconBox, { backgroundColor: `${accentColor}25` }]}>
            <Ionicons name="link" size={22} color={accentColor} />
          </View>
          <View style={styles.quickCallTextCol}>
            <Text style={styles.quickCallTitle}>Create Call Link</Text>
            <Text style={styles.quickCallSub}>Share a link for your WhatsApp / Telegram video call</Text>
          </View>
        </View>
      </GlassContainer>

      <Text style={styles.sectionTitle}>Recent Calls</Text>

      {calls.map((call) => {
        const isMissed = call.type === 'missed';
        return (
          <TouchableOpacity key={call.id} activeOpacity={0.8} style={styles.callRowTouchable}>
            <GlassContainer variant="card" style={styles.callCard}>
              <Image source={{ uri: call.avatar }} style={styles.avatar} />

              <View style={styles.callInfoCol}>
                <Text style={[styles.callName, isMissed && { color: '#EF4444' }]}>{call.name}</Text>
                <View style={styles.callMetaRow}>
                  <Ionicons
                    name={
                      call.type === 'incoming'
                        ? 'arrow-down'
                        : call.type === 'outgoing'
                        ? 'arrow-up'
                        : 'close'
                    }
                    size={14}
                    color={isMissed ? '#EF4444' : '#00F5A0'}
                  />
                  <Text style={styles.callTimestamp}>{call.timestamp}</Text>
                  {call.duration && <Text style={styles.callDuration}>• {call.duration}</Text>}
                </View>
              </View>

              <TouchableOpacity
                style={[styles.callActionBtn, { backgroundColor: `${accentColor}20` }]}
                onPress={() => onMakeCall?.(call.name, call.callType === 'video')}
              >
                <Ionicons
                  name={call.callType === 'video' ? 'videocam' : 'call'}
                  size={18}
                  color={accentColor}
                />
              </TouchableOpacity>
            </GlassContainer>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  quickCallCard: {
    padding: 14,
    marginBottom: 8,
  },
  quickCallRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  quickCallTextCol: {
    flex: 1,
  },
  quickCallTitle: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  quickCallSub: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  callRowTouchable: {
    marginVertical: 2,
  },
  callCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 14,
  },
  callInfoCol: {
    flex: 1,
  },
  callName: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  callMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  callTimestamp: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  callDuration: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
  },
  callActionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
});
