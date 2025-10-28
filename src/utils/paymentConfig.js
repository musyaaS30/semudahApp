// Mock payment configuration
// In a real application, you would integrate with actual payment gateways

export const processMidtransPayment = async (paymentData) => {
  // This is a mock implementation
  // In reality, you would call your backend API which then calls Midtrans API
  
  const { service, customer, paymentMethod } = paymentData
  
  // Generate random transaction ID
  const transactionId = 'TRX-' + Date.now() + Math.random().toString(36).substr(2, 9)
  
  // Mock payment URL (in reality, this would be from Midtrans)
  const paymentUrl = `https://app.midtrans.com/snap/v2/vtweb/${transactionId}`
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // In a real implementation, you would:
  // 1. Send payment data to your backend
  // 2. Backend creates Midtrans transaction
  // 3. Return the payment URL from Midtrans
  
  console.log('Processing Midtrans payment:', {
    transactionId,
    service: service.name,
    amount: service.price,
    customer: customer.name,
    paymentMethod
  })
  
  return {
    success: true,
    paymentUrl,
    transactionId
  }
}

export const processManualPayment = async (paymentData) => {
  const { service, customer } = paymentData
  
  // Create WhatsApp message
  const message = `Halo SEMUDAH, saya ingin konsultasi/memesan layanan:

Layanan: ${service.name}
Nama: ${customer.name}
Email: ${customer.email}
Telepon: ${customer.phone}
${customer.address ? `Alamat: ${customer.address}` : ''}
${customer.notes ? `Catatan: ${customer.notes}` : ''}

Saya tertarik dengan layanan ini dan ingin berdiskusi lebih lanjut.`

  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`
  
  console.log('Sending WhatsApp message:', {
    service: service.name,
    customer: customer.name,
    phone: customer.phone
  })
  
  return {
    success: true,
    whatsappUrl
  }
}

// Mock function to simulate backend API call
export const createTransaction = async (transactionData) => {
  // In a real application, this would be an API call to your backend
  const response = await fetch('/api/transactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transactionData),
  })
  
  if (!response.ok) {
    throw new Error('Failed to create transaction')
  }
  
  return response.json()
}