// utils/getNumber.ts
export function getNumber(text: string) {
  return Number(
    text
      .replace(/[() ]/g, "")  // remove spaces and ()
      .replace(/\D/g, "")     // remove all non-digits
  );
}
 
 