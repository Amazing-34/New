function getGrade(score) {
    if (typeof score !== 'number' || score < 0 || score > 100) {
        return 'Invalid score';
    }
  if (score >= 70) return 'A';
  else if (score >= 60) return 'B';
  else if (score >= 50) return 'C';
  else if (score >= 40) return 'D';
  else return 'F';
}
  console.log(getGrade(85)); // Output: 'A'
  console.log(getGrade(65)); // Output: 'B'
  console.log(getGrade(55)); // Output: 'C'
  console.log(getGrade(45)); // Output: 'D'
  console.log(getGrade(35)); // Output: 'F'
  console.log(getGrade(-10)); // Output: 'Invalid score'
  console.log(getGrade(110)); // Output: 'Invalid score'