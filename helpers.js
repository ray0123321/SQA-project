/** Returns a string of `length` repeated characters (default 'A'). */
function repeatChar(length, char = 'A') {
  return char.repeat(length);
}

/** Short unique suffix (8 digits) so records created on the shared demo site do not collide. */
function uniqueSuffix() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`.slice(-8);
}

module.exports = { repeatChar, uniqueSuffix };
