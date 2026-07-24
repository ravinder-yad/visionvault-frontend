import dayjs from 'dayjs';

export const formatDate = (dateString, formatPattern = 'MMMM DD, YYYY') => {
  return dayjs(dateString).format(formatPattern);
};

export const formatTime = (dateString, formatPattern = 'hh:mm A') => {
  return dayjs(dateString).format(formatPattern);
};

export const getRelativeTime = (dateString) => {
  // Return simple relative calculation or use relativeTime plugin
  const diffMs = new Date() - new Date(dateString);
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return formatDate(dateString);
};
