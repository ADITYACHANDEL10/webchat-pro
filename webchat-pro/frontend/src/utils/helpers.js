export const getInitials = (name = '') =>
  name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

const AV_COLORS = ['av-purple', 'av-teal', 'av-amber', 'av-red', 'av-pink'];
export const getAvColor = (name = '') =>
  AV_COLORS[name.charCodeAt(0) % AV_COLORS.length];

export const formatTime = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit', hour12: true,
  });
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
};

export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

export const truncate = (str = '', len = 40) =>
  str.length > len ? str.slice(0, len) + '…' : str;

const EMOJIS = ['😊','😂','❤️','👍','🔥','😍','🎉','😎','🙏','✅','😅','🤔','💯','🚀','👏'];
export const EMOJI_LIST = EMOJIS;
