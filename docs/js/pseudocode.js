// This file contains the pseudocode plus links to their respective GitHub source.
// The format is an array of strings, one per line, for each algorithm in the object.

export const PSEUDOCODE = {
  search: 
  `search(value)
  current = root
  while current != null
    if current.value = value
      return true
    else if value < current.value
      current = current.left
    else
      current = current.right
  return false`.split("\n"),

  insert: 
  `insert(value, parent = root)
  newNode = new Node(value)
  if root = null
    root = new Node(value)
    return true
  if value = parent.value
    return false
  if newNode.value < parent.value
    if parent.left = null
      parent.left = newNode
      return true
    else
      insert(value, parent.left)
      return
  else
    if parent.right = null
      parent.right = newNode
      return true
    else
      insert(value, parent.right)
      return`.split("\n"),

  delete: 
  `delete(value, node = root)
  if node = null
    return null
  if value < node.value
    node.left = delete(value, node.left)
  else if value > node.value
    node.right = delete(value, node.right)
  else
    if node.left = null and node.right = null
      if node = root
        root = null
      return null
    if node.left = null
      if node = root
        root = node.right
      return node.right
    if node.right = null
      if node = root
        root = node.left
      return node.left
    Choose either successor or predecessor to replace node
    if height(node.left) > height(node.right)
      predecessor = maximum node in node.left subtree
      node.value = predecessor.value
      node.left = delete(predecessor.value, node.left)
    else
      successor = minimum node in node.right subtree
      node.value = successor.value
      node.right = delete(successor.value, node.right)
  return node`.split("\n"),

  selectByRank: 
  `selectByRank(k, root = tree.root)
  if root = null
    return null
  size = sizeOf(root)
  if k is not an integer or k < 1 or k > size
    return null
  remainingRank = k
  current = root
  while current != null
    leftSize = sizeOf(current.left)
    currentRank = leftSize + 1
    overallCurrentRank = currentRank + (k - remainingRank)
    if remainingRank = currentRank
      return current
    if remainingRank < currentRank
      current = current.left
    else
      remainingRank = remainingRank - currentRank
      current = current.right
  return null`.split("\n")
};

// Permalinks to the GitHub source for each algorithm
export const ALG_GITHUB = {
  search: "https://github.com/LunarCoder/BinaryTreeVisualizer/blob/7c3da381da784171910d4b2cd3ca61f33d083755/docs/js/bst.js#L28",
  insert: "https://github.com/LunarCoder/BinaryTreeVisualizer/blob/7c3da381da784171910d4b2cd3ca61f33d083755/docs/js/bst.js#L95",
  delete: "https://github.com/LunarCoder/BinaryTreeVisualizer/blob/7c3da381da784171910d4b2cd3ca61f33d083755/docs/js/bst.js#L196",
  selectByRank: "https://github.com/LunarCoder/BinaryTreeVisualizer/blob/7c3da381da784171910d4b2cd3ca61f33d083755/docs/js/bst.js#L417"
}