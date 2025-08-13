function arrayPlusArray(arr1, arr2) {
  var sum = 0;
  
  for (var i = 0; i < arr1.length; i++) {
    const arr1Value = arr1[i];
    const arr2Value = arr2[i];
    const addedValue = arr1Value + arr2Value;
    sum += addedValue
  }
  
  return sum;
}