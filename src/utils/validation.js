export function normaliseIndianMobile(value) {
  let mobile = String(value).trim().replace(/[\s-]/g, '');
  if (mobile.startsWith('+91')) mobile = mobile.slice(3);
  else if (mobile.startsWith('91') && mobile.length > 10) mobile = mobile.slice(2);
  else if (mobile.startsWith('0') && mobile.length > 10) mobile = mobile.slice(1);
  return mobile;
}

export function validateName(value) {
  const name = String(value).trim();
  if (!name) return 'Please enter your full name.';
  if (name.length < 2 || name.length > 60) return 'Use 2 to 60 characters.';
  if (!/^[\p{L} .]+$/u.test(name)) return 'Use letters, spaces and dots only.';
  return '';
}

export function validateMobile(value) {
  const mobile = normaliseIndianMobile(value);
  if (!/^[6-9]\d{9}$/.test(mobile)) return 'Enter a valid 10-digit Indian mobile number.';
  return '';
}
