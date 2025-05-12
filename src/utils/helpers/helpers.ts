// Generate a 6-digit code
export const generateCode = (digit: number = 6) => {
  const [start, end] = Array.from({ length: digit }).reduce(
    (prev: any[], _, index) => {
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

// Generate an expiration timestamp
export const generateExpirationTimestamp = ({
  days = 0,
  hours = 0,
  minutes = 0,
}: {
  minutes?: number | undefined;
  hours?: number | undefined;
  days?: number | undefined;
}) => {
  const now = new Date();
  return new Date(
    now.getTime() + minutes * 60000 + hours * 3600000 + days * 86400000
  ).getTime();
};

// Verify the code
export const verifyCode = (
  inputCode: string | number,
  generatedCode: string | number,
  expirationTimestamp: number
) => {
  const now = new Date().getTime();
  if (inputCode !== generatedCode) {
    return { valid: false, message: "Invalid code" };
  }
  if (now > expirationTimestamp) {
    return { valid: false, message: "Code has expired" };
  }
  return { valid: true, message: "Code is valid" };
};

// // Example usage
// const code = generateCode();
// const expiration = generateExpirationTimestamp(15); // 15 minutes from now

// console.log(`Generated Code: ${code}`);
// console.log(`Expiration Time: ${new Date(expiration).toLocaleString()}`);

// // Simulate user input
// const userInput = code; // replace with actual user input

// // Verify the code
// const result = verifyCode(userInput, code, expiration);

// console.log(result.message);
