/** On a touch screen, Enter puts the keyboard away so the results show. */
export const closeKeyboardOnEnter = ({ key, target }) => {
  if (key === 'Enter' && window.matchMedia?.('(pointer: coarse)').matches) {
    target.blur();
  }
};
