function noSpace(x){
  const array = x.split(" ");
  
  var arrax = [];
  
  for (var i = 0; i < array.length; i++) {
    const trimmedString = array[i].trim();
    arrax.push(trimmedString)
  }
  
  return arrax.join("");
}