import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './Icons';

export function CategoryFilterBar({
  allLabel = 'ALL SERVICES',
  categories = [],
  counts = {},
  totalCount = 0,
  activeCategory,
  onSelectCategory,
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search services...',
  filteredCount = 0,
  visibleCount = 3,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const primaryCategories = categories.slice(0, visibleCount);
  const overflowCategories = categories.slice(visibleCount);
  const isOverflowActive = overflowCategories.includes(activeCategory);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (cat) => {
    onSelectCategory(cat);
    setDropdownOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Category Pills + More Categories Dropdown */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleSelect('All')}
          className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeCategory === 'All'
              ? 'bg-[#152C4E] text-white shadow-md'
              : 'bg-white text-[#1E293B] border border-[#1E3A5F]/15 hover:border-[#C59B3D]/60'
          }`}
        >
          <span>{allLabel}</span>
          <span
            className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold inline-flex items-center justify-center ${
              activeCategory === 'All'
                ? 'bg-[#DEC078] text-[#152C4E]'
                : 'bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            {totalCount}
          </span>
        </button>

        {primaryCategories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelect(cat)}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                active
                  ? 'bg-[#152C4E] text-white shadow-md'
                  : 'bg-white text-[#1E293B] border border-[#1E3A5F]/15 hover:border-[#C59B3D]/60'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold inline-flex items-center justify-center ${
                  active ? 'bg-[#DEC078] text-[#152C4E]' : 'bg-[#F1F5F9] text-[#475569]'
                }`}
              >
                {counts[cat] || 0}
              </span>
            </button>
          );
        })}

        {overflowCategories.length > 0 && (
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                isOverflowActive
                  ? 'bg-[#152C4E] text-white border-[#152C4E] shadow-md'
                  : dropdownOpen
                  ? 'bg-[#FEF7E0] text-[#152C4E] border-[#C59B3D] shadow-sm'
                  : 'bg-[#FEF9E7]/70 text-[#1E293B] border-[#C59B3D]/70 hover:bg-[#FEF7E0] hover:border-[#C59B3D]'
              }`}
            >
              <Icon
                name="filter"
                className={`w-3.5 h-3.5 ${isOverflowActive ? 'text-[#DEC078]' : 'text-[#152C4E]'}`}
              />
              <span>{isOverflowActive ? activeCategory : 'More Categories'}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[11px] font-bold ${
                  isOverflowActive
                    ? 'bg-[#DEC078] text-[#152C4E]'
                    : 'bg-[#DEC078]/45 text-[#8A6316]'
                }`}
              >
                +{overflowCategories.length}
              </span>
              <Icon
                name="chevronDown"
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="More filter categories"
                className="absolute left-0 sm:left-auto sm:right-0 mt-2.5 w-72 sm:w-80 rounded-2xl bg-white shadow-2xl border border-[#1E3A5F]/15 p-2.5 z-50 animate-fade-in"
              >
                <div className="flex items-center justify-between px-2.5 pt-1 pb-2.5 mb-1.5 border-b border-[#1E3A5F]/10">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                    <Icon name="sparkles" className="w-3.5 h-3.5 text-[#C59B3D]" />
                    <span>More Filter Categories</span>
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {overflowCategories.length} Categories
                  </span>
                </div>

                <div className="space-y-1 max-h-72 overflow-y-auto">
                  {overflowCategories.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => handleSelect(cat)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EFF4FA] text-[#152C4E] font-bold'
                            : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#152C4E] font-medium'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-left">
                          <span className="w-2 h-2 rounded-full bg-[#E5A93B] shrink-0" />
                          <span>{cat}</span>
                        </span>
                        <span
                          className={`min-w-[24px] h-6 px-1.5 rounded-full text-xs font-semibold inline-flex items-center justify-center ${
                            active
                              ? 'bg-[#152C4E] text-white'
                              : 'bg-[#F1F5F9] text-[#475569]'
                          }`}
                        >
                          {counts[cat] || 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Search Bar Card */}
      {onSearchChange && (
        <div className="rounded-2xl bg-white border border-[#1E3A5F]/10 shadow-sm p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Icon
              name="search"
              className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-full border border-[#1E3A5F]/15 focus:border-[#C59B3D] focus:outline-none text-sm text-[#1E293B] placeholder:text-[#94A3B8] bg-[#F8FAFC]/60 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#64748B] hover:text-[#152C4E] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <Icon name="close" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[#64748B] px-1">
            <span>
              Showing <strong className="text-[#152C4E]">{filteredCount}</strong> of {totalCount}
            </span>
            {(activeCategory !== 'All' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  handleSelect('All');
                  onSearchChange('');
                }}
                className="font-semibold text-[#C59B3D] hover:text-[#152C4E] transition-colors cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
