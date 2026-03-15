import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

type ChatType = 'personal' | 'department' | 'project' | 'announcement';

type ChatItem = {
  id: string;
  name: string;
  type: ChatType;
  unread: number;
  members: string;
  lastMessage: string;
  time: string;
  online?: boolean;
};

type MessageItem = {
  id: string;
  byMe: boolean;
  sender: string;
  content: string;
  time: string;
  status?: 'sent' | 'seen';
};

export function CommunicationModule() {
  const [tab, setTab] = useState<'all' | 'unread'>('all');
  const [selectedChat, setSelectedChat] = useState('phong-ky-thuat');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [callingState, setCallingState] = useState<{ mode: 'voice' | 'video'; name: string } | null>(null);
  const [attachmentCount, setAttachmentCount] = useState(0);
  const replyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const callingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [channels, setChannels] = useState<ChatItem[]>([
    { id: 'phong-ky-thuat', name: 'Phòng Kỹ Thuật', unread: 3, type: 'department', members: '12 thành viên · 8 online', lastMessage: 'Ai free review code giúp mình với?', time: '10:34' },
    { id: 'website-redesign', name: 'Dự án Website Redesign', unread: 0, type: 'project', members: '7 thành viên · 4 online', lastMessage: 'Hôm nay chốt UI bản cuối nhé.', time: '09:12' },
    { id: 'thong-bao', name: 'Thông báo chung', unread: 2, type: 'announcement', members: 'Toàn công ty', lastMessage: 'Reminder: Team building thứ 7 tuần này.', time: '08:45' },
    { id: 'tran-thi-b', name: 'Trần Thị B', unread: 1, type: 'personal', members: 'Online', lastMessage: 'Bạn gửi mình report cuối ngày nhé.', time: '11:05', online: true }
  ]);
  const [messagesByChat, setMessagesByChat] = useState<Record<string, MessageItem[]>>({
    'phong-ky-thuat': [
      { id: 'm1', byMe: false, sender: 'Phạm Thị D', content: 'Ai free review code giúp mình với?', time: '10:30' },
      { id: 'm2', byMe: true, sender: 'Bạn', content: 'Mình check ngay nhé.', time: '10:32', status: 'seen' },
      { id: 'm3', byMe: false, sender: 'Hoàng Văn E', content: 'Mình đã push bản cập nhật mới.', time: '10:34' }
    ],
    'website-redesign': [
      { id: 'm4', byMe: false, sender: 'Trần Thị B', content: 'Hôm nay chốt UI bản cuối nhé.', time: '09:12' }
    ],
    'thong-bao': [
      { id: 'm5', byMe: false, sender: 'HR Team', content: 'Reminder: Team building thứ 7 tuần này.', time: '08:45' }
    ],
    'tran-thi-b': [
      { id: 'm6', byMe: false, sender: 'Trần Thị B', content: 'Bạn gửi mình report cuối ngày nhé.', time: '11:05' }
    ]
  });

  const unreadCount = channels.filter((channel) => channel.unread > 0).length;

  const filtered = channels.filter((channel) => {
    const normalizedQuery = query.trim().toLowerCase();
    const bySearch =
      !normalizedQuery ||
      channel.name.toLowerCase().includes(normalizedQuery) ||
      channel.lastMessage.toLowerCase().includes(normalizedQuery);
    const byTab = tab === 'all' ? true : channel.unread > 0;
    return bySearch && byTab;
  });

  const current = useMemo(() => channels.find((channel) => channel.id === selectedChat) ?? channels[0], [channels, selectedChat]);
  const currentMessages = messagesByChat[selectedChat] ?? [];

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) {
        clearTimeout(replyTimeoutRef.current);
      }
      if (callingTimeoutRef.current) {
        clearTimeout(callingTimeoutRef.current);
      }
    };
  }, []);

  const typeLabel = useMemo(() => {
    const map: Record<ChatType, string> = {
      personal: 'Cá nhân',
      department: 'Phòng ban',
      project: 'Dự án',
      announcement: 'Thông báo'
    };
    return map[current.type];
  }, [current.type]);

  const getNow = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  };

  const openChat = (chatId: string) => {
    setSelectedChat(chatId);
    setChannels((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, unread: 0 } : chat)));
  };

  const appendMessage = (chatId: string, item: MessageItem) => {
    setMessagesByChat((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] ?? []), item]
    }));
    setChannels((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, lastMessage: item.content, time: item.time } : chat)));
  };

  const getAutoReply = (chat: ChatItem) => {
    if (chat.type === 'personal') return 'Ok bạn, mình nhận được rồi. Mình gửi lại trong 15 phút nhé.';
    if (chat.type === 'project') return 'Update đã nhận. Team sẽ confirm trong cuộc họp 14:00.';
    if (chat.type === 'announcement') return 'Đã ghi nhận thông báo, cảm ơn bạn.';
    return 'Mình đã nhận, để mình check và phản hồi ngay.';
  };

  const handleSend = () => {
    const content = message.trim();
    if (!content || sending) return;
    const chatId = selectedChat;
    const activeChat = channels.find((chat) => chat.id === chatId);
    if (!activeChat) return;

    const time = getNow();
    const newMessage: MessageItem = {
      id: `${chatId}-${Date.now()}`,
      byMe: true,
      sender: 'Bạn',
      content,
      time,
      status: 'sent'
    };

    setSending(true);
    appendMessage(chatId, newMessage);
    setMessage('');

    setTimeout(() => {
      setSending(false);
      setMessagesByChat((prev) => ({
        ...prev,
        [chatId]: (prev[chatId] ?? []).map((item) => (item.id === newMessage.id ? { ...item, status: 'seen' } : item))
      }));
    }, 320);

    if (replyTimeoutRef.current) {
      clearTimeout(replyTimeoutRef.current);
    }

    replyTimeoutRef.current = setTimeout(() => {
      const replyMessage: MessageItem = {
        id: `${chatId}-reply-${Date.now()}`,
        byMe: false,
        sender: activeChat.name,
        content: getAutoReply(activeChat),
        time: getNow()
      };
      appendMessage(chatId, replyMessage);
      setChannels((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                unread: chat.id === selectedChat ? 0 : chat.unread + 1,
                lastMessage: replyMessage.content,
                time: replyMessage.time
              }
            : chat
        )
      );
    }, 1100);
  };

  const startCall = (mode: 'voice' | 'video') => {
    setCallingState({ mode, name: current.name });
    if (callingTimeoutRef.current) {
      clearTimeout(callingTimeoutRef.current);
    }
    callingTimeoutRef.current = setTimeout(() => {
      setCallingState(null);
    }, 1800);
  };

  const handleAttach = () => {
    setAttachmentCount((prev) => prev + 1);
    setMessage((prev) => (prev ? `${prev} [Đính kèm ${attachmentCount + 1}]` : `[Đính kèm ${attachmentCount + 1}]`));
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Truyền thông</Text>
      <View style={sectionStyles.row}>
        {(['all', 'unread'] as const).map((itemTab) => (
          <Pressable key={itemTab} style={[sectionStyles.chip, tab === itemTab && sectionStyles.chipActive]} onPress={() => setTab(itemTab)}>
            <Text style={[sectionStyles.chipText, tab === itemTab && sectionStyles.chipTextActive]}>
              {itemTab === 'all' ? `Tất cả (${channels.length})` : `Chưa đọc (${unreadCount})`}
            </Text>
          </Pressable>
        ))}
      </View>
      <TextInput value={query} onChangeText={setQuery} placeholder="Tìm kênh chat..." placeholderTextColor={colors.textSoft} style={sectionStyles.input} />

      <ScrollView style={styles.chatList} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>Không tìm thấy cuộc trò chuyện</Text>
            <Text style={styles.emptyText}>Thử đổi từ khóa hoặc chuyển về tab Tất cả.</Text>
          </View>
        ) : null}
        {filtered.map((channel) => (
          <Pressable key={channel.id} style={[styles.chatItem, selectedChat === channel.id && styles.chatItemActive]} onPress={() => openChat(channel.id)}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{channel.name.charAt(0)}</Text>
              </View>
              {channel.online ? <View style={styles.onlineDot} /> : null}
            </View>

            <View style={styles.chatMeta}>
              <View style={styles.chatTopRow}>
                <View style={styles.chatNameWrap}>
                  <Text style={styles.chatName}>{channel.name}</Text>
                  <Text style={styles.chatType}>{channel.type === 'project' ? 'Dự án' : channel.type === 'department' ? 'Phòng ban' : channel.type === 'announcement' ? 'Thông báo' : 'Cá nhân'}</Text>
                </View>
                <Text style={styles.chatTime}>{channel.time}</Text>
              </View>
              <Text style={styles.chatLastMessage} numberOfLines={1}>{channel.lastMessage || `${channel.type} · ${channel.members}`}</Text>
            </View>

            {channel.unread > 0 ? (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{channel.unread}</Text>
              </View>
            ) : null}
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.conversationCard}>
        {callingState ? (
          <View style={styles.callingBanner}>
            <Text style={styles.callingText}>{callingState.mode === 'video' ? 'Đang kết nối video call' : 'Đang kết nối thoại'} · {callingState.name}</Text>
          </View>
        ) : null}
        <View style={styles.conversationHeader}>
          <View style={styles.conversationMainInfo}>
            <Text style={styles.conversationTitle}>{current.name}</Text>
            <Text style={styles.conversationSub}>{current.members}</Text>
            <Text style={styles.conversationTag}>{typeLabel}</Text>
          </View>
          <View style={styles.quickActions}>
            <Pressable style={styles.iconAction} onPress={() => startCall('voice')}>
              <Text style={styles.iconActionText}>📞</Text>
            </Pressable>
            <Pressable style={styles.iconAction} onPress={() => startCall('video')}>
              <Text style={styles.iconActionText}>🎥</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView style={styles.messageList} contentContainerStyle={styles.messageListContent}>
          {currentMessages.map((item) => (
            <View key={item.id} style={[styles.messageRow, item.byMe && styles.messageRowMine]}>
              {!item.byMe ? <Text style={styles.senderText}>{item.sender}</Text> : null}
              <View style={[styles.messageBubble, item.byMe ? styles.messageBubbleMine : styles.messageBubbleOther]}>
                <Text style={[styles.messageText, item.byMe && styles.messageTextMine]}>{item.content}</Text>
              </View>
              <Text style={styles.messageTime}>{item.time}{item.byMe && item.status ? ` · ${item.status === 'seen' ? 'Đã xem' : 'Đã gửi'}` : ''}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.composerRow}>
          <Pressable style={styles.attachButton} onPress={handleAttach}>
            <Text style={styles.attachButtonText}>＋</Text>
          </Pressable>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Nhập tin nhắn..."
            placeholderTextColor={colors.textSoft}
            style={styles.composerInput}
          />
          <Pressable style={[styles.sendButton, sending && styles.sendButtonDisabled]} onPress={handleSend}>
            <Text style={styles.sendButtonText}>{sending ? 'Đang gửi' : 'Gửi'}</Text>
          </Pressable>
        </View>
        <Text style={styles.attachHint}>Đính kèm chờ gửi: {attachmentCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chatList: {
    maxHeight: 220,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surfaceAlt
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border
  },
  chatItemActive: {
    backgroundColor: colors.primarySoft
  },
  avatarWrap: {
    position: 'relative'
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: {
    color: colors.primary,
    fontWeight: '800'
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    position: 'absolute',
    right: 0,
    bottom: 1,
    borderWidth: 1,
    borderColor: colors.surface
  },
  chatMeta: {
    flex: 1,
    minWidth: 0,
    gap: 2
  },
  chatTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6
  },
  chatNameWrap: {
    flex: 1,
    minWidth: 0
  },
  chatName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700'
  },
  chatType: {
    marginTop: 2,
    color: colors.textSoft,
    fontSize: 11
  },
  chatTime: {
    color: colors.textSoft,
    fontSize: 11
  },
  chatLastMessage: {
    color: colors.textSoft,
    fontSize: 12
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5
  },
  unreadText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700'
  },
  conversationCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
    padding: 12,
    gap: 10
  },
  callingBanner: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  callingText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700'
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  conversationMainInfo: {
    flex: 1,
    minWidth: 0
  },
  conversationTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800'
  },
  conversationSub: {
    color: colors.textSoft,
    fontSize: 12
  },
  quickActions: {
    flexDirection: 'row',
    gap: 8
  },
  conversationTag: {
    marginTop: 3,
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700'
  },
  iconAction: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconActionText: {
    fontSize: 14
  },
  messageList: {
    maxHeight: 280,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt
  },
  messageListContent: {
    padding: 10,
    gap: 8
  },
  messageRow: {
    alignItems: 'flex-start',
    maxWidth: '85%'
  },
  messageRowMine: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end'
  },
  senderText: {
    color: colors.textSoft,
    fontSize: 11,
    marginBottom: 3
  },
  messageBubble: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1
  },
  messageBubbleMine: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  messageBubbleOther: {
    backgroundColor: colors.surface,
    borderColor: colors.border
  },
  messageText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 18
  },
  messageTextMine: {
    color: colors.white
  },
  messageTime: {
    color: colors.textSoft,
    fontSize: 10,
    marginTop: 3
  },
  emptyWrap: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 3
  },
  emptyTitle: {
    color: colors.text,
    fontWeight: '700'
  },
  emptyText: {
    color: colors.textSoft,
    fontSize: 12
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  attachButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center'
  },
  attachButtonText: {
    color: colors.text,
    fontSize: 18,
    marginTop: -1,
    fontWeight: '600'
  },
  composerInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.surfaceAlt,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  sendButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.primary
  },
  sendButtonDisabled: {
    opacity: 0.7
  },
  sendButtonText: {
    color: colors.white,
    fontWeight: '700'
  },
  attachHint: {
    color: colors.textSoft,
    fontSize: 11,
    textAlign: 'right'
  }
});
