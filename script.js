function checkEligibility() {
  const age = parseFloat(prompt(`What is your age?`));
  const language = prompt(`What programming language do your know?`);
  // return { age, language };

  //const result = checkEligibility();
  //const age = result.age;
  //const language = result.language.toLowerCase();

  if (age >= 18 && language === 'javascript') {
    alert("You're eligible to apply!\nWelcome, JavaScript Developer!");
  } else if (age < 18) {
    alert('You must be at least 18.');
  } else {
    alert('We are only hiring JavaScript developers at the moment.');
  }
}
