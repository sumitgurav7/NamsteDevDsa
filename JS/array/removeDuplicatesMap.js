function removeDuplicates(arr = []) {
  const map = new Set();
  for (let ele of arr) {
    if (!map.has(ele)) {
      map.add(ele)
    }
  }
  const res = [];
  for(let ele of map.values()){
    res.push(ele);
  }
  return res
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))