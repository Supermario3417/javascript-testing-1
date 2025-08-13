function solution(str){
  const arr = str.split("");
  const reversed = arr.reverse();
  const joined = reversed.join("");
  return joined;
}

solution("3417");