
let seconds = prompt("Enter the number of seconds:");

let minutes = Math.floor(seconds / 60);
let remainingSeconds = seconds % 60;

alert(`${seconds} seconds is equal to ${minutes} minutes and ${remainingSeconds} seconds.`);

