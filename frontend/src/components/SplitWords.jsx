import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SplitWords({
  text,
  highlightWord = '',
  highlightClass = 'italic text-teal-800',
  className = '',
  as: Tag = 'h2',
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.045,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll('.gsap-word');

      const animConfig = {
        y: '0%',
        opacity: 1,
        rotateX: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger,
        delay,
      };

      if (triggerOnScroll) {
        animConfig.scrollTrigger = {
          trigger: containerRef.current,
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play reverse play reverse',
        };
      }

      gsap.fromTo(
        words,
        { y: '115%', opacity: 0, rotateX: -20 },
        animConfig
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, triggerOnScroll, delay, stagger]);

  const wordList = text.split(' ');

  return (
    <Tag ref={containerRef} className={className}>
      {wordList.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isHighlighted =
          highlightWord && cleanWord.toLowerCase() === highlightWord.toLowerCase();

        return (
          <span
            key={index}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.26em]"
          >
            <span
              className={`gsap-word inline-block will-change-transform ${
                isHighlighted ? highlightClass : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}