// Longest substring without repeating characters (Sliding Window)
function longestSubstring (s) {
  let left = 0;
  let right = 0;
  let maxLength = 0;
  let set = new Set();

  for(let right = 0; right < s.length;) {
    let letter = s[right];
    if(!set.has(letter)) {
      set.add(letter);
      maxLength = Math.max(maxLength, set.size);
      right++;
    } else {
        set.delete(s[left]);
        left++;
    }
  }
  return maxLength;
}

console.log(longestSubstring('ccaabbbacfgh'));