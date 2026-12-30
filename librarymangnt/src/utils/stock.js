export const getStockVariant = (copies) => {
  if (!copies || copies <= 0) return { variant: "out", label: "Out of Stock" };
  if (copies <= 3) return { variant: "low", label: `Only ${copies} left` };
  return { variant: "available", label: `${copies} in stock` };
};

