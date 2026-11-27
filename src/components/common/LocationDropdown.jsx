import { useEffect, useRef, useState } from 'react';
import { useLocationContext } from '../../context/LocationContext';
import { useToast } from '../../context/ToastContext';

export default function LocationDropdown() {
  const { areas, location, selectLocation } = useLocationContext();
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    function handleOpenRequest() {
      setIsOpen(true);
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('khalo:open-location-dropdown', handleOpenRequest);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('khalo:open-location-dropdown', handleOpenRequest);
    };
  }, []);

  const handleSelect = (areaName) => {
    selectLocation(areaName);
    setIsOpen(false);
    showToast({ type: 'location', title: areaName, icon: 'location_on' });
  };

  return (
    <div
      className={`location-selector${isOpen ? ' is-open' : ''}`}
      id="location-selector-wrap"
      ref={wrapRef}
    >
      <button
        type="button"
        className="location-btn"
        id="location-dropdown-btn"
        aria-label="Select delivery area"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg className="icon-location" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <span id="current-location-text">{location || 'Select Area'}</span>
        <svg className="icon-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`location-dropdown-menu${isOpen ? ' is-open' : ''}`}
        id="location-dropdown-menu"
        role="menu"
        aria-label="Delivery locations"
      >
        <div className="location-dropdown-header">
          <span className="location-dropdown-title">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--primary-container, #ff6b35)' }}
            >
              <path d="M12 21s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 7.2c0 7.3-8 11.8-8 11.8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Select Delivery Area
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="location-dropdown-city">Karachi</span>
            <button
              type="button"
              className="location-modal-close"
              aria-label="Close"
              title="Close"
              onClick={() => setIsOpen(false)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="location-dropdown-list">
          {areas.map((area) => {
            const isSelected = Boolean(
              location && location.toLowerCase() === area.name.toLowerCase()
            );
            return (
              <button
                key={area.name}
                type="button"
                className={`location-dropdown-item${isSelected ? ' is-selected' : ''}`}
                data-area={area.name}
                role="menuitem"
                onClick={() => handleSelect(area.name)}
              >
                <div className="item-meta">
                  <span className="item-name">{area.name}</span>
                  <span className="item-time">
                    {area.sub} &bull; {area.time}
                  </span>
                </div>
                <svg
                  className="item-check"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: isSelected ? 'inline-block' : 'none' }}
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
