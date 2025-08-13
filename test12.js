function getAverage(marks){
  var average = 0;
  for (i = 0; i < marks.length; i++){
    average += marks[i];
  }
  return Math.floor(average / marks.length);
}

getAverage([100, 60, 64, 98, 93, 89, 96, 99, 100]);