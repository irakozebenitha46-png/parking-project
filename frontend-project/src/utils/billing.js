export const calculateBill = (entry, exit) => {
  const start = new Date(entry);
  const end = new Date(exit);

  let hours = Math.ceil((end - start) / (1000 * 60 * 60));
  return hours * 500;
};