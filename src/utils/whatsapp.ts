export const sendToWhatsapp = (data: {
  name: string
  phone: string
  age: string
  service: string
  date: string
  message: string
}) => {
  const text = `
*New Appointment Request*

👤 Name: ${data.name}
📞 Phone: ${data.phone}
🎂 Age: ${data.age}
🩺 Service: ${data.service}
📅 Date: ${data.date}
📝 Symptoms: ${data.message}
  `

  const encoded = encodeURIComponent(text)
window.open(
    `https://wa.me/917999999999?text=${encoded}`,
    '_blank'
  )
}