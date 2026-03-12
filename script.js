// ALOGRITHM NAME 
// LOOP through set 1
   // if element is not in set 2 - add to sum
   
// LOOP through set 2
   // if element is not in set 1 - add to sum
// return sum

// 7 + 2 + 4 = 13;
  let sum = 0
  let set1 = [1, 2, 3, 4,6];
  let set2 = [2, 5, 6,3,1, 7];
   for (let i = 1; i < set1.length; i++) {  // start from 1 because 1 is in set 2 
      // let (start, condition, increment)
      if (checker(set2, set1[i]) == false) { // 
         sum = sum + set1[i];
      }
   }
  
   for (let i = 0; i < set2.length; i++) {
      if (checker(set1, set2[i]) == false) {
         sum = sum + set2[i];
      }
}
    console.log(sum);
  

function checker(arr, val) { // array and value 
   for (let i = 0;i < arr.length;i++) { // let (start, condition, increment)
      if (arr[i] == val) {
         return true;
   }
   }
   return false;
}