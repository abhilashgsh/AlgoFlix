export const algorithmData = {
  'bubble-sort': {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    videoId: 'xli_FI7CuzA',
    pseudocode: `function bubbleSort(array)
  for i from 0 to array.length - 1
    for j from 0 to array.length - 1 - i
      if array[j] > array[j + 1]
        swap(array[j], array[j + 1])
  return array`,
    theory: 'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    time: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    }
  },
  'insertion-sort': {
    id: 'insertion-sort',
    title: 'Insertion Sort',
    videoId: 'JU767SDMDvA',
    pseudocode: `function insertionSort(array)
  for i from 1 to array.length - 1
    key = array[i]
    j = i - 1
    while j >= 0 and array[j] > key
      array[j + 1] = array[j]
      j = j - 1
    array[j + 1] = key
  return array`,
    theory: 'Insertion sort is a simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.',
    time: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    }
  },
  'merge-sort': {
    id: 'merge-sort',
    title: 'Merge Sort',
    videoId: '4VqmGXwpLqc',
    pseudocode: `function mergeSort(array)
  if array.length <= 1
    return array
  
  mid = array.length / 2
  left = mergeSort(array[0...mid])
  right = mergeSort(array[mid...end])
  
  return merge(left, right)`,
    theory: 'Merge Sort is a Divide and Conquer algorithm. It divides the input array into two halves, calls itself for the two halves, and then merges the two sorted halves.',
    time: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    }
  },
  'quick-sort': {
    id: 'quick-sort',
    title: 'Quick Sort',
    videoId: 'Hoixgm4-P4M',
    pseudocode: `function quickSort(array, low, high)
  if low < high
    pi = partition(array, low, high)
    quickSort(array, low, pi - 1)
    quickSort(array, pi + 1, high)

function partition(array, low, high)
  pivot = array[high]
  i = low - 1
  for j from low to high - 1
    if array[j] < pivot
      i++
      swap(array[i], array[j])
  swap(array[i + 1], array[high])
  return i + 1`,
    theory: 'QuickSort is a Divide and Conquer algorithm. It picks an element as pivot and partitions the given array around the picked pivot. There are many different versions of quickSort that pick pivot in different ways.',
    time: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)'
    }
  },
  'bfs': {
    id: 'bfs',
    title: 'Breadth First Search',
    videoId: 'oDqjPvD54OU',
    pseudocode: `function BFS(graph, startNode)
  queue = new Queue()
  visited = new Set()
  
  queue.enqueue(startNode)
  visited.add(startNode)
  
  while not queue.isEmpty()
    currentNode = queue.dequeue()
    print(currentNode)
    
    for neighbor in graph[currentNode]
      if neighbor not in visited
        visited.add(neighbor)
        queue.enqueue(neighbor)`,
    theory: 'Breadth-First Search (BFS) is an algorithm for traversing or searching tree or graph data structures. It starts at the tree root and explores all nodes at the present depth prior to moving on to the nodes at the next depth level.',
    time: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    }
  },
  'dfs': {
    id: 'dfs',
    title: 'Depth First Search',
    videoId: '7fujbpJ0LB4',
    pseudocode: `function DFS(graph, node, visited)
  if node not in visited
    visited.add(node)
    print(node)
    for neighbor in graph[node]
      DFS(graph, neighbor, visited)`,
    theory: 'Depth-First Search (DFS) is an algorithm for traversing or searching tree or graph data structures. The algorithm starts at the root node and explores as far as possible along each branch before backtracking.',
    time: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)'
    }
  },
  'knapsack': {
    id: 'knapsack',
    title: '0/1 Knapsack',
    videoId: '8LusJS5-OUo',
    pseudocode: `function knapsack(W, wt, val, n)
  K = 2D array of size (n + 1) x (W + 1)
  
  for i from 0 to n
    for w from 0 to W
      if i == 0 or w == 0
        K[i][w] = 0
      else if wt[i - 1] <= w
        K[i][w] = max(val[i - 1] + K[i - 1][w - wt[i - 1]], K[i - 1][w])
      else
        K[i][w] = K[i - 1][w]
        
  return K[n][W]`,
    theory: 'The knapsack problem is a problem in combinatorial optimization: Given a set of items, each with a weight and a value, determine the number of each item to include in a collection so that the total weight is less than or equal to a given limit and the total value is as large as possible.',
    time: {
      best: 'O(n * W)',
      average: 'O(n * W)',
      worst: 'O(n * W)'
    }
  }
};
