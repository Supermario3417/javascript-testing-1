function findSmallestInt(arr) {
  
  var smallestNumber;
  
  for(var i = 0; i < arr.length; i++) {
    
    const selectedNumber = arr[i];
    
    if (i == 0) {
      smallestNumber = selectedNumber;
    }
    
    if (smallestNumber > selectedNumber) {
      smallestNumber = selectedNumber;
    }
  }
  return smallestNumber;
}

findSmallestInt([3, 4, 1, 7]);