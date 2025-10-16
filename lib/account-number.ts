export const validateAccountNoMod11 = (accountNo: string): boolean => {
  const weights = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  const accWithoutSpaces = accountNo.replace(/[\s.]+/g, '');

  if (accWithoutSpaces.length !== 11) return false;

  const checkDigits = Number.parseInt(accWithoutSpaces.charAt(10), 10);
  const accountNoWithoutDigits = accWithoutSpaces.substring(0, 10);

  let sum = 0;
  for (let index = 0; index < 10; index++) {
    sum += Number.parseInt(accountNoWithoutDigits.charAt(index), 10) * weights[index];
  }

  const remainder = sum % 11;
  return checkDigits === (remainder === 0 ? 0 : 11 - remainder);
}

export const createValidAccountNumberMod11 = (): string => {
  const weights = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let accountNumber = '';

  for (let i = 0; i < 10; i++) {
    accountNumber += Math.floor(Math.random() * 10);
  }

  let sum = 0;
  for (let index = 0; index < 10; index++) {
    sum += Number.parseInt(accountNumber.charAt(index), 10) * weights[index];
  }

  const remainder = sum % 11;
  const checkDigit = remainder === 0 ? 0 : 11 - remainder;
  return accountNumber + checkDigit;
}

export const formatAccountNumber = (accountNo: string): string => {
  const cleaned = accountNo.replace(/[\s.]+/g, '');
  if (cleaned.length !== 11) return accountNo;

  // Format as XXXX.XX.XXXXX
  return `${cleaned.substring(0, 4)}.${cleaned.substring(4, 6)}.${cleaned.substring(6, 11)}`;
}
