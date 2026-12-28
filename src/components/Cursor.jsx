import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const Cursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isTouch] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(pointer: coarse)').matches;
    }
    return false;
  });

  const springConfig = { damping: 28, stiffness: 220, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    if (isTouch) return;

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const clickable = target.closest('a, button, [role="button"], input, textarea, .hover-target');
      
      if (clickable) {
        setIsHovering(true);
        const customText = clickable.getAttribute('data-cursor');
        setCursorText(customText || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Outer electric chrome ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-white/40 bg-gradient-to-tr from-[#00F0FF]/10 via-[#E6E0F0]/5 to-transparent backdrop-blur-[1px] shadow-[0_0_20px_rgba(0,240,255,0.18)] flex items-center justify-center transition-opacity duration-300"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? (cursorText ? 84 : 48) : 28,
          height: isHovering ? (cursorText ? 84 : 48) : 28,
          borderColor: isHovering ? 'rgba(0, 240, 255, 0.85)' : 'rgba(229, 228, 226, 0.4)',
          backgroundColor: isHovering ? 'rgba(0, 240, 255, 0.12)' : 'rgba(255, 255, 255, 0.04)',
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        {cursorText && (
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#00F0FF] font-bold select-none text-center px-1">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Inner electric cyan core bead */}
      <div 
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          opacity: isHovering ? 0 : 1
        }}
      />
    </>
  );
};

export default Cursor;
