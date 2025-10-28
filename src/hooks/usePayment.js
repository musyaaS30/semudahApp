import { useState } from 'react'
import { processMidtransPayment, processManualPayment } from '../utils/paymentConfig'

export const usePayment = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const processPayment = async (paymentData) => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      if (paymentData.service.price > 0) {
        // For paid services, use Midtrans
        const midtransResult = await processMidtransPayment(paymentData)
        if (midtransResult.success) {
          window.open(midtransResult.paymentUrl, '_blank')
          return true
        } else {
          throw new Error(midtransResult.error || 'Payment failed')
        }
      } else {
        // For free consultations, send to WhatsApp
        const manualResult = await processManualPayment(paymentData)
        if (manualResult.success) {
          window.open(manualResult.whatsappUrl, '_blank')
          return true
        } else {
          throw new Error(manualResult.error || 'Failed to send message')
        }
      }
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  return {
    processPayment,
    isLoading,
    error
  }
}