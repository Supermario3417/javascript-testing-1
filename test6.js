function getCount(str) {
  var VowelCount = 0;
  
  const arr = str.split("");
  
  for (var i = 0; i < arr.length; i++) {
    switch(arr[i]) {
      case 'a':
        VowelCount++;
        break;
      case 'e':
        VowelCount++;
        break;
      case 'i':
        VowelCount++;
        break;
      case 'o':
        VowelCount++;
        break;
      case 'u':
        VowelCount++;
    }
  }
  return VowelCount;
}

getCount("abracadabra");