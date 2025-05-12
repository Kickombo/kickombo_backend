const generateExpirationTimestamp = (minutes = 0, hours = 0, days = 0) => {
  const now = new Date();
  return new Date(
    now.getTime() + minutes * 60000 + hours * 3600000 + days * 86400000
  ).getTime();
};
// const timestamp = generateExpirationTimestamp(0, 24, 0);

const generateCode = (digit = 6) => {
  const [start, end] = Array.from({ length: digit }).reduce(
    (prev, _, index) => {
      if (index === 0) {
        return prev;
      }
      const start = Number(`${prev[0]}0`);
      const end = Number(`${prev[1]}0`);
      return [start, end];
    },
    [1, 9]
  );

  return Math.floor(start + Math.random() * end).toString();
};

const code = generateCode();
console.log("code >>", code);
