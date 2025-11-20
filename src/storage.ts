export const saveMessages = (messages: string[]) => {
  localStorage.setItem('messages', JSON.stringify(messages));
};

export const loadMessages = (): string[] => {
  const saved = localStorage.getItem('messages');
  return saved ? JSON.parse(saved) : [];
};