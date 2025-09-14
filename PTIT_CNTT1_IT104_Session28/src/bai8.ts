type FilterCallback<T> = (result: T[]) => void;

function myFilter<T>(array: T[], searchValue: T, callback: FilterCallback<T>): void {
  const result: T[] = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] === searchValue) {
      result.push(array[i]);
    }
  }

  callback(result);
}

const numbers2: number[] = [1, 2, 2, 3, 4, 5, 6];
myFilter(numbers2, 2, (result) => {
  console.log(result); 
})
