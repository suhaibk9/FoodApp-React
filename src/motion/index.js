import React, { useRef } from 'react';
import {
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

export const MotionProvider = ({ children }) => (
  <LazyMotion features={domAnimation}>{children}</LazyMotion>
);

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.58, 1]);
  return <m.span style={{ opacity }}>{children}</m.span>;
};

// Lights a sentence up word by word as it scrolls through the screen.
export const ScrollWords = ({ children }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.6'],
  });
  const words = children.split(' ');

  return (
    <p ref={ref}>
      {reduced
        ? children
        : words.map((word, index) => (
            <React.Fragment key={index}>
              <Word
                progress={scrollYProgress}
                range={[index / words.length, (index + 1) / words.length]}
              >
                {word}
              </Word>{' '}
            </React.Fragment>
          ))}
    </p>
  );
};
