// A pure function: same input, same output, no React. Easy to test.
// values = { name, mahallah, pickupTime }. Returns an errors object; {} means valid.
export function validateCheckout(values) {
  const errors = {};

  if (values.name.trim().length < 3) {
    errors.name = "Enter your name (at least 3 characters).";
  }

  if (!values.mahallah) {
    errors.mahallah = "Select a mahallah.";
  }

  if (!values.pickupTime) {
    errors.pickupTime = "Choose a pickup time.";
  } else if (values.pickupTime < "07:00" || values.pickupTime > "22:00") {
    errors.pickupTime = "Choose a time between 07:00 and 22:00.";
  }

  return errors;
}
