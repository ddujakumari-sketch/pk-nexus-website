import validator from 'validator'

/**
 * Returns an array of error strings. Empty array means valid.
 */
export function validateInquiry(data) {
  const errors = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Full name is required (minimum 2 characters).')
  }

  if (!data.mobile || !/^[6-9]\d{9}$/.test(data.mobile.trim())) {
    errors.push('A valid 10-digit Indian mobile number is required.')
  }

  if (!data.email || !validator.isEmail(data.email.trim())) {
    errors.push('A valid email address is required.')
  }

  if (!data.service || data.service.trim() === '') {
    errors.push('Please select a service.')
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.push('Project description must be at least 10 characters.')
  }

  return errors
}
