import React, { useEffect, useRef } from 'react';
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CDN_URL } from '../utils/constants';

const SPRING = { stiffness: 90, damping: 16 };
const FINE_POINTER = '(hover: hover) and (pointer: fine)';
// How far each plate moves with the mouse. The small ones sit higher.
const DEPTHS = [10, 30, 38, 26, 34];

const Plate = ({ src, depth, x, y, scroll }) => {
  const plateX = useTransform(x, (value) => value * depth);
  const plateY = useTransform(
    [y, scroll],
    ([value, scrolled]) => value * depth - scrolled * depth * 0.004
  );
  return (
    <m.div className="plate" style={{ x: plateX, y: plateY }}>
      {src && <img src={src} alt="" />}
    </m.div>
  );
};

/**
 * Plates of food from the restaurants on the list. With a mouse they slide
 * over each other by height; scrolling separates them a little on any device.
 */
const Thali = ({ restaurants }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const { scrollY } = useScroll();
  const scroll = useTransform(scrollY, (value) =>
    reduced ? 0 : Math.min(value, 900)
  );

  useEffect(() => {
    if (reduced || !window.matchMedia?.(FINE_POINTER).matches) return undefined;
    const area = ref.current.closest('.home-hero');
    const handleMove = (event) => {
      if (event.pointerType === 'touch') return;
      x.set(event.clientX / window.innerWidth - 0.5);
      y.set(event.clientY / window.innerHeight - 0.5);
    };
    const handleLeave = () => {
      x.set(0);
      y.set(0);
    };
    area.addEventListener('pointermove', handleMove);
    area.addEventListener('pointerleave', handleLeave);
    return () => {
      area.removeEventListener('pointermove', handleMove);
      area.removeEventListener('pointerleave', handleLeave);
    };
  }, [reduced, x, y]);

  return (
    <div ref={ref} className="thali" aria-hidden="true">
      {DEPTHS.map((depth, index) => {
        const id = restaurants[index]?.cloudinaryImageId;
        return (
          <Plate
            key={index}
            src={id && `${CDN_URL}${id}`}
            {...{ depth, x, y, scroll }}
          />
        );
      })}
    </div>
  );
};

export default Thali;
