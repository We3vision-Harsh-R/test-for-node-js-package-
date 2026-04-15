import React, { useRef, useEffect } from 'react';
import './BrandingSection.css';



const BrandingSection = () => {
  const brandingRef = useRef(null);
  const textRef = useRef(null);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    let timeoutId;
    let animationFrameId;

    const startAnimation = () => {
      isAnimatingRef.current = true;
      let startTimestamp = null;
      const duration = 1500; // 1.5 seconds for the sweep animation

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = timestamp - startTimestamp;

        // Map progress to percentage: -20% to 120%
        const percent = -20 + (progress / duration) * 140;

        if (textRef.current) {
          textRef.current.style.setProperty('--mouse-x', `${percent}%`);
        }

        if (progress < duration) {
          animationFrameId = window.requestAnimationFrame(step);
        } else {
          isAnimatingRef.current = false;
          // Gently return to 50% (center position) at the end
          if (textRef.current) {
            textRef.current.style.setProperty('--mouse-x', '50%');
          }
        }
      };

      animationFrameId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Set initially off-screen to the left so it's dark
          if (textRef.current) {
            textRef.current.style.setProperty('--mouse-x', '-20%');
          }

          // Clear any previous timeouts/animations
          clearTimeout(timeoutId);
          if (animationFrameId) cancelAnimationFrame(animationFrameId);

          // Wait 2 seconds before starting the animation
          timeoutId = setTimeout(() => {
            startAnimation();
          }, 500);

        } else {
          // Clear out the state if it leaves the viewport
          clearTimeout(timeoutId);
          if (animationFrameId) cancelAnimationFrame(animationFrameId);
          isAnimatingRef.current = false;
        }
      },
      { threshold: 0.1 } // Trigger when just 10% is visible
    );

    if (brandingRef.current) {
      observer.observe(brandingRef.current);
    }

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!textRef.current || isAnimatingRef.current) return;
    const { left, width } = textRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    textRef.current.style.setProperty('--mouse-x', `${x}%`);
  };

  const handleMouseLeave = () => {
    if (!textRef.current || isAnimatingRef.current) return;
    textRef.current.style.setProperty('--mouse-x', '50%');
  };

  return (
    <div
      className="branding-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={brandingRef}
    >
      <div className="branding-content">
        <h1 className="branding-main-text">WeBugMate</h1>
        <p className="branding-sub-text">Introduced by</p>
        <h1
          className="branding-shimmer-text"
          ref={textRef}
        >
          We3vision
        </h1>
      </div>
    </div>
  );
};

export default BrandingSection;
