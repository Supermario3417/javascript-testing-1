function points(games) {
  var totalPoints = 0;
  
  for (var i = 0; i < games.length; i++) {
    
    const value = games[i];
    
    const parts = value.split(":");
    
    if (parts[0] > parts[1]) {
      totalPoints += 3;
    } else if (parts[0] == parts[1]) {
      totalPoints += 1;
    }
  }
  return totalPoints;
}