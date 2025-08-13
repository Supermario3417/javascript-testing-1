function countSheeps(sheep) {
  return sheep.filter(s => s === true).length;
}

countSheeps([true, true, true, false, true, true, true, true, true,  false, true, false, true, false, false, true, true, true, true, true, false, false, true, true]);