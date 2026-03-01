
// I have 3 ways to solve this problem.
// 1. Using a for loop (simple and easy to understand, it loop from 1 to n . Every iteration add the value of i to the sum)
// 2. Using a while loop (this is same the for loop, use other syntax)
// 3. Using a recursive function (it will re-call the function until n is 0)

// 1. Using a for loop
var sum_to_n_a = function(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

// 2. Using a while loop
var sum_to_n_b = function(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
};

// 3. Using a recursive function
var sum_to_n_c = function(n) {
  if (n === 0) {
    return 0;
  }
  return n + sum_to_n_c(n - 1);
};