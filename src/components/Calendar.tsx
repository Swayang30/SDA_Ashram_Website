'use client'

import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns'
import { events } from '@/data/events'

interface CalendarProps {
  className?: string
}

export default function Calendar({ className = '' }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Days before month start (empty cells)
  const startPadding = getDay(monthStart) // 0 = Sunday

  // Get events for a date
  const getEventsForDate = (date: Date) =>
    events.filter(e => isSameDay(new Date(e.date), date))

  const selectedEvents = selectedDate ? getEventsForDate(selectedDate) : []

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className={`bg-[#FAF6EE] rounded-sm card-warm overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#1A0A00]">
        <button
          onClick={() => setCurrentMonth(m => subMonths(m, 1))}
          className="w-8 h-8 flex items-center justify-center text-[#FAF6EE]/60 hover:text-[#E07A2F] transition-colors"
          aria-label="Previous month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-display text-[#FAF6EE] text-lg">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={() => setCurrentMonth(m => addMonths(m, 1))}
          className="w-8 h-8 flex items-center justify-center text-[#FAF6EE]/60 hover:text-[#E07A2F] transition-colors"
          aria-label="Next month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="p-4">
        {/* Day names */}
        <div className="grid grid-cols-7 mb-2">
          {dayNames.map(d => (
            <div key={d} className="text-center text-[#2C2C2C]/40 text-xs font-medium py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {/* Padding cells */}
          {Array.from({ length: startPadding }).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}

          {days.map(day => {
            const dayEvents = getEventsForDate(day)
            const hasEvents = dayEvents.length > 0
            const isSelected = selectedDate ? isSameDay(day, selectedDate) : false
            const isCurrentDay = isToday(day)
            const isCurrentMonth = isSameMonth(day, currentMonth)

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(isSelected ? null : day)}
                className={`
                  relative flex flex-col items-center justify-center aspect-square rounded-sm text-xs transition-all duration-150
                  ${!isCurrentMonth ? 'opacity-30' : ''}
                  ${isSelected ? 'bg-[#E07A2F] text-[#FAF6EE]' : isCurrentDay ? 'bg-[#E07A2F]/15 text-[#E07A2F] font-semibold' : 'text-[#2C2C2C] hover:bg-[#E07A2F]/10'}
                `}
              >
                <span>{format(day, 'd')}</span>
                {hasEvents && (
                  <span className={`calendar-day-dot mt-0.5 ${isSelected ? 'bg-[#FAF6EE]' : ''}`} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected date events */}
      {selectedDate && (
        <div className="border-t border-[#E07A2F]/20 px-4 py-4">
          <p className="text-xs font-medium text-[#E07A2F] uppercase tracking-wider mb-3">
            {format(selectedDate, 'MMMM d, yyyy')}
          </p>
          {selectedEvents.length > 0 ? (
            <ul className="space-y-2">
              {selectedEvents.map(e => (
                <li key={e.id} className="flex items-start gap-2 text-xs text-[#2C2C2C]/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E07A2F] mt-1.5 shrink-0" />
                  <span>{e.title}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-[#2C2C2C]/40">No events scheduled.</p>
          )}
        </div>
      )}
    </div>
  )
}
