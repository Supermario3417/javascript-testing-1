var humanYearsCatYearsDogYears = function(humanYears) {
  var catsAge;
  var dogsAge;
  
  if(humanYears == 1) {
    return [humanYears, 15, 15];
  }
  
  if(humanYears == 2) {
    return [humanYears, 24, 24];
  }
  
  const exessYears = humanYears - 2;
  const extraCatYears = exessYears * 4;
  const extraDogYears = exessYears * 5;
  
  
  return [humanYears,24 + extraCatYears ,24 + extraDogYears];
}