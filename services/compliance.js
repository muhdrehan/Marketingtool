const bannedWords = [
  "cure",
  "diagnose",
  "guaranteed recovery",
  "instant relief"
];

function validateContent(text) {
  return !bannedWords.some(word =>
    text.toLowerCase().includes(word)
  );
}

module.exports = { validateContent };
