// formatter.js
// Handles number/currency formatting for display

export function formatPrice(price, currency) {
  if (price === undefined || price === null) return 'N/A';
  
  let decimals = 2;
  if (price < 0.01) decimals = 6;
  else if (price < 1) decimals = 4;
  else if (price < 10) decimals = 3;
  
  const formatted = price.toLocaleString('en-US', { 
    minimumFractionDigits: decimals, 
    maximumFractionDigits: decimals 
  });

  switch (currency) {
    case 'USD': return `$${formatted}`;
    case 'EUR': return `€${formatted}`;
    case 'GBP': return `£${formatted}`;
    case 'JPY': return `¥${formatted}`;
    default: return `${formatted} ${currency}`;
  }
}

export function formatChange(change, changePercent, currency) {
  if (change === undefined || changePercent === undefined) return 'N/A';
  const isPositive = change >= 0;
  const absChange = Math.abs(change);
  const absChangePercent = Math.abs(changePercent);
  const sign = isPositive ? '+' : '-';
  const formattedVal = formatPrice(absChange, currency);
  return `${sign}${formattedVal} (${sign}${absChangePercent.toFixed(2)}%)`;
}
