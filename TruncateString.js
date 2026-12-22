
function truncateString(str, num) {
  if (str.length > num) {
    return str.slice(0, num) + "...";
  } else {
    return str;
  }
}

console.log("A-tisket a-tasket A green and yellow basket");
console.log("Peter Piper picked a peck of pickled peppers");
