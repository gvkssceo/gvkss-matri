'use client';

import { useState, useEffect } from 'react';

interface RoleFilterBarProps {
  availableRoles: string[]; // Available roles to filter by
  selectedRole: string;
  selectedGender: string;
  minAge: string;
  maxAge: string;
  searchQuery: string;
  onRoleChange: (role: string) => void;
  onGenderChange: (gender: string) => void;
  onMinAgeChange: (age: string) => void;
  onMaxAgeChange: (age: string) => void;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
}

export default function RoleFilterBar({
  availableRoles,
  selectedRole,
  selectedGender,
  minAge,
  maxAge,
  searchQuery,
  onRoleChange,
  onGenderChange,
  onMinAgeChange,
  onMaxAgeChange,
  onSearchChange,
  onClearFilters,
}: RoleFilterBarProps) {
  const [sliderMin, setSliderMin] = useState(18);
  const [sliderMax, setSliderMax] = useState(50);

  useEffect(() => {
    if (minAge) {
      const parsed = parseInt(minAge);
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 150) {
        setSliderMin(parsed);
      }
    } else if (minAge === '') {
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
      setSliderMax(50);
    }
  }, [maxAge]);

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
        const clampedValue = Math.min(150, sliderMin + 1);
        setSliderMax(clampedValue);
        onMaxAgeChange(clampedValue.toString());
      }
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const hasActiveFilters = selectedRole !== 'all' || selectedGender !== 'all' || minAge !== '' || maxAge !== '' || searchQuery !== '';

  return (
    <div className='mb-6 w-full'>
      <div className='flex flex-col gap-4 p-6 rounded-xl border border-zinc-500 bg-zinc-800 shadow-lg'>
        {/* Search Bar */}
        <div className='w-full'>
          <form onSubmit={handleSearch} className='relative w-full'>
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className='w-full px-4 py-2 pl-10 rounded-lg bg-zinc-900 border border-zinc-600 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            />
            <svg
              className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-zinc-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              strokeWidth={2.5}
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
            </svg>
          </form>
        </div>

        {/* Filters Row */}
        <div className='flex flex-wrap items-start gap-6'>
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
          </div>

          {/* Reset Filters Button */}
          {hasActiveFilters && (
            <div className='flex items-end'>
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
      </div>
    </div>
  );
}
