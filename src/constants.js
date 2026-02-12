// Valentine GIFs – override via env for Render: VITE_GIF_ASK, VITE_GIF_YES
const DEFAULT_GIF_ASK =
  'https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHplZXdwbWR5bXZrZG41d3lveGIwcHMxZnNyYTZoMWc4MnQyeXU0NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cQSjIBgUC2NbMKEm9q/giphy.gif';
const DEFAULT_GIF_YES =
  'https://tenor.com/view/kawai-budding-pop-in-love-spinning-turning-gif-16043158.gif';
export const GIF_ASK = import.meta.env.VITE_GIF_ASK ?? DEFAULT_GIF_ASK;
export const GIF_YES = import.meta.env.VITE_GIF_YES ?? DEFAULT_GIF_YES;

export const NO_BUTTON_LABELS = [
  'No',
  'Are you sure?',
  'Really?',
  'Please?',
  'Pretty please?',
  "I'll cry",
  'Say yes 😢',
];
