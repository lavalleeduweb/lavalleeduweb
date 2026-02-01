'use client'

import { createContext, useContext, useState } from 'react'

const PlanContext = createContext()

export function PlanProvider({ children }) {
  const [selectedPlan, setSelectedPlan] = useState('')

  return (
    <PlanContext.Provider value={{ selectedPlan, setSelectedPlan }}>
      {children}
    </PlanContext.Provider>
  )
}

export function usePlan() {
  const context = useContext(PlanContext)
  if (!context) {
    throw new Error('usePlan must be used within PlanProvider')
  }
  return context
}