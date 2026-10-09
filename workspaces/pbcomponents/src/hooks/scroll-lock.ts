// счётчик, чтобы несколько открытых окон блокировали скролл вместе и снимали его только когда закрылось последнее
let lockCount = 0;
let previousOverflow = '';
let previousPaddingRight = '';

export const lockScroll = () => {
  if (typeof document === 'undefined') return;

  lockCount += 1;
  if (lockCount > 1) return;

  const { body, documentElement } = document;
  const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

  previousOverflow = body.style.overflow;
  previousPaddingRight = body.style.paddingRight;

  body.style.overflow = 'hidden';
  // компенсируем исчезнувший скроллбар, чтобы страница не дёргалась
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${(parseFloat(getComputedStyle(body).paddingRight) || 0) + scrollbarWidth}px`;
  }
};

export const unlockScroll = () => {
  if (typeof document === 'undefined' || lockCount === 0) return;

  lockCount -= 1;
  if (lockCount > 0) return;

  document.body.style.overflow = previousOverflow;
  document.body.style.paddingRight = previousPaddingRight;
};
