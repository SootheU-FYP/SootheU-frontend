import React, { useRef, useState, useEffect } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

function TabsList({ value, onChange }) {
  const tabs = ['upcoming', 'completed', 'cancelled', 'rescheduled'];
  return (
    <div className="flex gap-6 border-b border-[#793eab]/20 pb-3">
      {tabs.map((tabValue) => (
        <button
          key={tabValue}
          onClick={() => onChange(tabValue)}
          className={`p-2 capitalize transition duration-200 rounded-full px-4`}
          style={{
            background: value === tabValue ? '#793eab' : 'rgba(121,62,171,0.12)',
            color: value === tabValue ? '#fff' : '#310b5a',
          }}
        >
          {tabValue}
        </button>
      ))}
    </div>
  );
}

export default function MyAppointmentTabs({ value, onChange }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 0);
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth);
  };

  const scrollBy = (distance) => {
    scrollRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  return (
    <>
      {/* MOBILE: scrollable pill nav */}
      <nav className="md:hidden relative w-full py-3 px-4 -mb-2">
        {showLeft && (
          <button
            onClick={() => scrollBy(-120)}
            className="absolute left-1 top-2/5 -translate-y-1/2 z-10
                      w-8 h-8 rounded-full bg-white shadow flex items-center justify-center"
            aria-label="Scroll left"
          >
            <IoIosArrowBack size={18} color="#310b5a" />
          </button>
        )}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="overflow-x-auto whitespace-nowrap scrollbar-hide"
        >
          <TabsList value={value} onChange={onChange} />
        </div>
        {showRight && (
          <button
            onClick={() => scrollBy(120)}
            className="absolute right-1 top-2/5 -translate-y-1/2 z-10
                      w-8 h-8 rounded-full bg-white shadow flex items-center justify-center"
            aria-label="Scroll right"
          >
            <IoIosArrowForward size={18} color="#310b5a" />
          </button>
        )}
      </nav>

      {/* DESKTOP: regular tabs */}
      <div className="hidden md:flex">
        <TabsList value={value} onChange={onChange} />
      </div>
    </>
  );
}
