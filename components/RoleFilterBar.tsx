'use client';

import { useState, useEffect, useRef } from 'react';

interface RoleFilterBarProps {
  availableRoles: string[]; // Available roles to filter by
  selectedRole: string;
  selectedGender: string;
  minAge: string;
  maxAge: string;
  onRoleChange: (role: string) => void;
  onGenderChange: (gender: string) => void;
  onMinAgeChange: (age: string) => void;
  onMaxAgeChange: (age: string) => void;
  onClearFilters: () => void;
}

export default function RoleFilterBar({
  availableRoles,
  selectedRole,
  selectedGender,
  minAge,
  maxAge,
  onRoleChange,
  onGenderChange,
  onMinAgeChange,
  onMaxAgeChange,
  onClearFilters,
}: RoleFilterBarProps) {
  const [sliderMin, setSliderMin] = useState(18);
  const [sliderMax, setSliderMax] = useState(50);
  const minSliderRef = useRef<HTMLInputElement>(null);
  const maxSliderRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (minAge) {
      const parsed = parseInt(minAge);
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 150) {
        setSliderMin(parsed);
      }
    } else if (minAge === '') {
      // Only reset if explicitly cleared
      setSliderMin(18);
    }
  }, [minAge]);

  useEffect(() => {
    if (maxAge) {
      const parsed = parseInt(maxAge);
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 150) {
        setSliderMax(parsed);
      }
    } else if (maxAge === '') {
      // Only reset if explicitly cleared
      setSliderMax(50);
    }
  }, [maxAge]);

  const handleSliderMinChange = (value: number) => {
    // Only update if value is valid and less than max
    if (value >= 0 && value < sliderMax) {
      setSliderMin(value);
      onMinAgeChange(value.toString());
    } else if (value >= sliderMax) {
      // If min would exceed max, clamp to max - 1, but DON'T change max
      const clampedValue = Math.max(0, sliderMax - 1);
      if (clampedValue !== sliderMin) {
        setSliderMin(clampedValue);
        onMinAgeChange(clampedValue.toString());
      }
    }
  };

  const handleSliderMaxChange = (value: number) => {
    // Only update if value is valid and greater than min
    if (value <= 150 && value > sliderMin) {
      setSliderMax(value);
      onMaxAgeChange(value.toString());
    } else if (value <= sliderMin) {
      // If max would be less than min, clamp to min + 1, but DON'T change min
      const clampedValue = Math.min(150, sliderMin + 1);
      if (clampedValue !== sliderMax) {
        setSliderMax(clampedValue);
        onMaxAgeChange(clampedValue.toString());
      }
    }
  };

  const handleMinInputChange = (val: string) => {
    if (val === '') {
      onMinAgeChange('');
      return;
    }
    const numVal = parseInt(val);
    if (!isNaN(numVal) && numVal >= 0 && numVal <= 150) {
      if (numVal < sliderMax) {
        setSliderMin(numVal);
        onMinAgeChange(val);
      } else {
        // Clamp to max - 1, but don't change max
        const clampedValue = Math.max(0, sliderMax - 1);
        setSliderMin(clampedValue);
        onMinAgeChange(clampedValue.toString());
      }
    }
  };

  const handleMaxInputChange = (val: string) => {
    if (val === '') {
      onMaxAgeChange('');
      return;
    }
    const numVal = parseInt(val);
    if (!isNaN(numVal) && numVal >= 0 && numVal <= 150) {
      if (numVal > sliderMin) {
        setSliderMax(numVal);
        onMaxAgeChange(val);
      } else {
        // Clamp to min + 1, but don't change min
        const clampedValue = Math.min(150, sliderMin + 1);
        setSliderMax(clampedValue);
        onMaxAgeChange(clampedValue.toString());
      }
    }
  };

  const hasActiveFilters = selectedRole !== 'all' || selectedGender !== 'all' || minAge !== '' || maxAge !== '';

  return (
    <div className='mb-6 w-full'>
      <div className='flex flex-wrap items-start gap-6 p-6 rounded-xl border border-zinc-500 bg-zinc-800 shadow-lg'>
        {/* Role Filter */}
        <div className='flex flex-col gap-2 min-w-[140px]'>
          <label className='text-sm font-medium text-zinc-300'>Role</label>
          <select
            value={selectedRole}
            onChange={(e) => onRoleChange(e.target.value)}
            className='px-4 py-2.5 rounded-lg border border-zinc-600 bg-zinc-900 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-zinc-500'
          >
            <option value="all">All Roles</option>
            {availableRoles.map((role) => (
              <option key={role} value={role}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Filter */}
        <div className='flex flex-col gap-2 min-w-[140px]'>
          <label className='text-sm font-medium text-zinc-300'>Gender</label>
          <select
            value={selectedGender}
            onChange={(e) => onGenderChange(e.target.value)}
            className='px-4 py-2.5 rounded-lg border border-zinc-600 bg-zinc-900 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer hover:border-zinc-500'
          >
            <option value="all">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Age Range */}
        <div className='flex flex-col gap-3 flex-1 min-w-[300px]'>
          <label className='text-sm font-medium text-zinc-300'>Age Range</label>
          <div className='flex items-center gap-3'>
            <input
              type="number"
              value={minAge || sliderMin}
              onChange={(e) => handleMinInputChange(e.target.value)}
              onBlur={(e) => {
                const val = e.target.value;
                if (val === '') {
                  setSliderMin(18);
                  onMinAgeChange('18');
                } else {
                  const numVal = parseInt(val);
                  if (!isNaN(numVal)) {
                    if (numVal >= sliderMax) {
                      const clampedValue = Math.max(0, sliderMax - 1);
                      setSliderMin(clampedValue);
                      onMinAgeChange(clampedValue.toString());
                    } else if (numVal < 0) {
                      setSliderMin(0);
                      onMinAgeChange('0');
                    } else {
                      setSliderMin(numVal);
                      onMinAgeChange(numVal.toString());
                    }
                  }
                }
              }}
              min="0"
              max="150"
              className='w-20 px-3 py-2.5 rounded-lg border border-zinc-600 bg-zinc-900 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all'
            />
            <span className='text-zinc-400'>-</span>
            <input
              type="number"
              value={maxAge || sliderMax}
              onChange={(e) => handleMaxInputChange(e.target.value)}
              onBlur={(e) => {
                const val = e.target.value;
                if (val === '') {
                  setSliderMax(50);
                  onMaxAgeChange('50');
                } else {
                  const numVal = parseInt(val);
                  if (!isNaN(numVal)) {
                    if (numVal <= sliderMin) {
                      const clampedValue = Math.min(150, sliderMin + 1);
                      setSliderMax(clampedValue);
                      onMaxAgeChange(clampedValue.toString());
                    } else if (numVal > 150) {
                      setSliderMax(150);
                      onMaxAgeChange('150');
                    } else {
                      setSliderMax(numVal);
                      onMaxAgeChange(numVal.toString());
                    }
                  }
                }
              }}
              min="0"
              max="150"
              className='w-20 px-3 py-2.5 rounded-lg border border-zinc-600 bg-zinc-900 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all'
            />
          </div>
          {/* Full range slider below */}
          <div className="relative w-full max-w-md h-2">
            <div className="absolute w-full h-1.5 bg-zinc-700 rounded-full"></div>
            <div 
              className="absolute h-1.5 bg-blue-500 rounded-full"
              style={{
                left: `${(sliderMin / 150) * 100}%`,
                width: `${((sliderMax - sliderMin) / 150) * 100}%`
              }}
            ></div>
            {/* Min slider - positioned below max slider */}
            <input
              ref={minSliderRef}
              type="range"
              min="0"
              max="150"
              value={sliderMin}
              onChange={(e) => {
                const newValue = parseInt(e.target.value);
                handleSliderMinChange(newValue);
              }}
              onInput={(e) => {
                const newValue = parseInt((e.target as HTMLInputElement).value);
                // Prevent if it would exceed max
                if (newValue < sliderMax) {
                  handleSliderMinChange(newValue);
                }
              }}
              style={{ zIndex: sliderMin >= sliderMax - 5 ? 10 : 5 }}
              className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb-min"
            />
            {/* Max slider - positioned on top */}
            <input
              ref={maxSliderRef}
              type="range"
              min="0"
              max="150"
              value={sliderMax}
              onChange={(e) => {
                const newValue = parseInt(e.target.value);
                handleSliderMaxChange(newValue);
              }}
              onInput={(e) => {
                const newValue = parseInt((e.target as HTMLInputElement).value);
                // Prevent if it would go below min
                if (newValue > sliderMin) {
                  handleSliderMaxChange(newValue);
                }
              }}
              style={{ zIndex: sliderMax <= sliderMin + 5 ? 10 : 15 }}
              className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb-max"
            />
          </div>
        </div>

        {/* Reset Filters Button */}
        {hasActiveFilters && (
          <div className='flex items-end pt-8'>
            <button
              type="button"
              onClick={onClearFilters}
              className='px-5 py-2.5 text-sm font-medium text-white bg-zinc-700 hover:bg-zinc-600 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center gap-2 shadow-md hover:shadow-lg'
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>
      <style jsx>{`
        .slider-thumb-min::-webkit-slider-thumb,
        .slider-thumb-max::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 3px solid #1e40af;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          transition: all 0.2s ease;
        }
        .slider-thumb-min::-webkit-slider-thumb:hover,
        .slider-thumb-max::-webkit-slider-thumb:hover {
          background: #2563eb;
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(59, 130, 246, 0.5);
        }
        .slider-thumb-min::-moz-range-thumb,
        .slider-thumb-max::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 3px solid #1e40af;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
          transition: all 0.2s ease;
        }
        .slider-thumb-min::-moz-range-thumb:hover,
        .slider-thumb-max::-moz-range-thumb:hover {
          background: #2563eb;
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </div>
  );
}
