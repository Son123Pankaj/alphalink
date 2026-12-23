export const demoFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', maxLength: 100 },
  { name: 'company', label: 'Organization', autoComplete: 'organization', maxLength: 160 },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', maxLength: 32 },
  { name: 'message', label: 'Message', maxLength: 2000 },
]

export function validateDemoRequest(input) {
  const details = {}
  for (const { name, label, maxLength } of demoFields) {
    const value = typeof input?.[name] === 'string' ? input[name].trim() : ''
    if (!value || value.length > maxLength || value.includes('\0')) {
      return { field: name, error: `Enter a ${label.toLowerCase()} of up to ${maxLength} characters.` }
    }
    if (name !== 'message' && /[\r\n]/.test(value)) {
      return { field: name, error: `Enter ${label.toLowerCase()} on one line.` }
    }
    details[name] = value
  }

  // Keep in step with public/api/demo.php, which checks the same rules on the server.
  const emailPattern =
    /^[\w!#$%&'*+\/=?^`{|}~-]+(?:\.[\w!#$%&'*+\/=?^`{|}~-]+)*@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}$/i
  if (!emailPattern.test(details.email)) {
    return { field: 'email', error: 'Enter a valid email address.' }
  }
  const digits = details.phone.replace(/\D/g, '')
  if (!/^\+?[\d ().-]+$/.test(details.phone) || !/^\d{7,15}$/.test(digits) || /^(\d)\1+$/.test(digits)) {
    return { field: 'phone', error: 'Enter a valid phone number, including your area or country code.' }
  }
  return { details }
}
