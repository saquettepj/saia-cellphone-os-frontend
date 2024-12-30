export const returnRemainingInstallments = (
  orderPrice: number | undefined,
  numberOfInstallments = 0,
  interest = 0,
  amountPaid: number | undefined
): number => {
  if (!orderPrice || !amountPaid) {
    return numberOfInstallments;
  }

  const totalWithInterest = orderPrice * Math.pow(1 + interest / 100, numberOfInstallments);

  const installmentValue = totalWithInterest / numberOfInstallments;

  const paidInstallments = Math.floor(amountPaid / installmentValue);

  const remainingBalance = totalWithInterest - paidInstallments * installmentValue;

  const remainingInstallments = Math.ceil(remainingBalance / installmentValue);

  return remainingInstallments
};
