// Returns array of states: { array: number[], comparing: number[], sorted: number[], swapping: number[] }

export const bubbleSort = (arr) => {
  const history = [];
  const n = arr.length;
  const currentArr = [...arr];
  const sorted = [];

  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [] });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      history.push({ array: [...currentArr], comparing: [j, j + 1], swapping: [], sorted: [...sorted] });
      
      if (currentArr[j] > currentArr[j + 1]) {
        history.push({ array: [...currentArr], comparing: [], swapping: [j, j + 1], sorted: [...sorted] });
        
        let temp = currentArr[j];
        currentArr[j] = currentArr[j + 1];
        currentArr[j + 1] = temp;
        
        history.push({ array: [...currentArr], comparing: [], swapping: [j, j + 1], sorted: [...sorted] });
      }
    }
    sorted.push(n - i - 1);
  }
  sorted.push(0);
  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [...sorted] });
  return history;
};

export const insertionSort = (arr) => {
  const history = [];
  const n = arr.length;
  const currentArr = [...arr];
  const sorted = [0];

  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [...sorted] });

  for (let i = 1; i < n; i++) {
    let key = currentArr[i];
    let j = i - 1;
    
    history.push({ array: [...currentArr], comparing: [i], swapping: [], sorted: [...sorted] });

    while (j >= 0 && currentArr[j] > key) {
      history.push({ array: [...currentArr], comparing: [j, j + 1], swapping: [], sorted: [...sorted] });
      history.push({ array: [...currentArr], comparing: [], swapping: [j, j + 1], sorted: [...sorted] });
      
      currentArr[j + 1] = currentArr[j];
      history.push({ array: [...currentArr], comparing: [], swapping: [j, j + 1], sorted: [...sorted] });
      j = j - 1;
    }
    currentArr[j + 1] = key;
    sorted.push(i);
    history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [...sorted] });
  }
  
  return history;
};

export const mergeSort = (arr) => {
  const history = [];
  const currentArr = [...arr];
  const sorted = []; // Merge sort visualizes sorted array at the end

  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [] });

  const merge = (low, mid, high) => {
    let left = currentArr.slice(low, mid + 1);
    let right = currentArr.slice(mid + 1, high + 1);
    
    let i = 0, j = 0, k = low;
    
    while (i < left.length && j < right.length) {
      history.push({ array: [...currentArr], comparing: [low + i, mid + 1 + j], swapping: [], sorted: [] });
      
      if (left[i] <= right[j]) {
        currentArr[k] = left[i];
        history.push({ array: [...currentArr], comparing: [], swapping: [k], sorted: [] });
        i++;
      } else {
        currentArr[k] = right[j];
        history.push({ array: [...currentArr], comparing: [], swapping: [k], sorted: [] });
        j++;
      }
      k++;
    }
    
    while (i < left.length) {
      currentArr[k] = left[i];
      history.push({ array: [...currentArr], comparing: [], swapping: [k], sorted: [] });
      i++;
      k++;
    }
    
    while (j < right.length) {
      currentArr[k] = right[j];
      history.push({ array: [...currentArr], comparing: [], swapping: [k], sorted: [] });
      j++;
      k++;
    }
  };

  const mergeSortHelper = (low, high) => {
    if (low < high) {
      const mid = Math.floor((low + high) / 2);
      mergeSortHelper(low, mid);
      mergeSortHelper(mid + 1, high);
      merge(low, mid, high);
    }
  };

  mergeSortHelper(0, currentArr.length - 1);
  
  for(let i=0; i<currentArr.length; i++) sorted.push(i);
  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [...sorted] });
  
  return history;
};

export const quickSort = (arr) => {
  const history = [];
  const currentArr = [...arr];
  const sorted = [];

  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [] });

  const partition = (low, high) => {
    let pivot = currentArr[high];
    let i = low - 1;
    
    history.push({ array: [...currentArr], comparing: [high], swapping: [], sorted: [...sorted] }); // Show pivot

    for (let j = low; j < high; j++) {
      history.push({ array: [...currentArr], comparing: [j, high], swapping: [], sorted: [...sorted] });
      if (currentArr[j] < pivot) {
        i++;
        history.push({ array: [...currentArr], comparing: [], swapping: [i, j], sorted: [...sorted] });
        let temp = currentArr[i];
        currentArr[i] = currentArr[j];
        currentArr[j] = temp;
        history.push({ array: [...currentArr], comparing: [], swapping: [i, j], sorted: [...sorted] });
      }
    }
    
    history.push({ array: [...currentArr], comparing: [], swapping: [i + 1, high], sorted: [...sorted] });
    let temp = currentArr[i + 1];
    currentArr[i + 1] = currentArr[high];
    currentArr[high] = temp;
    history.push({ array: [...currentArr], comparing: [], swapping: [i + 1, high], sorted: [...sorted] });
    
    sorted.push(i + 1);
    return i + 1;
  };

  const quickSortHelper = (low, high) => {
    if (low < high) {
      let pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    } else if (low === high) {
      sorted.push(low);
    }
  };

  quickSortHelper(0, currentArr.length - 1);
  history.push({ array: [...currentArr], comparing: [], swapping: [], sorted: [...sorted] });
  return history;
};
