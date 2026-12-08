// BST Definitions, logic, and associated algorithms.

//Simple implementation of Binary Search Tree node
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  clear() {
    this.root = null;
  }

  // Generator functions are utilized to segment each algorithm
  // This allows highlighting and code view updates in between steps.
  // Each step call yields information about the current node, the line/line number for the corresponding pseudocode, 
  // and an additional text description of the step for clarity.


  //A visualized iterative search algorithm
  *search(value) {
    yield {
      node: this.root,
      line: 1,
      text: `Searching for ${value} starting at root`
    };

    let current = this.root;
    yield {
      node: current,
      line: 2,
      text: `Searching for ${value} starting at root`
    };

    while (current !== null) {
      yield {
        node: current,
        line: 3,
        text: `Searching for ${value} at node ${current.value}`
      };
      if (current.value === value) {
        yield {
          node: current,
          line: 4
        };

        yield {
          node: current,
          line: 5,
          text: `Found ${value}`
        };
        return true;
      } else if (value < current.value) {
        yield {
          node: current,
          line: 6};

        yield {
          node: current,
          line: 7,
          text: `${value} < ${current.value}; search left`
        };
        current = current.left;
      } else {
        yield {
          node: current,
          line: 8
        };

        yield {
          node: current,
          line: 9,
          text: `${value} > ${current.value}; search right`
        };
        current = current.right;
      }
    }

    yield {
      node: null,
      line: 10,
      text: `${value} not found`
    };
    return false;
  }

  // A visualized recursive insert
  *insert(value, parent = this.root) {
    yield {
      node: parent,
      line: 1
    };

    yield {
      node: parent,
      line: 2,
      text: `Inserting ${value} starting at node ${parent ? parent.value : "null"}`
    };
    const newNode = new Node(value);

    yield {
      node: parent,
      line: 3
    };
    if (this.root === null) {
      yield {
        node: null,
        line: 4
      };
      this.root = new Node(value);

      yield {
        node: null,
        line: 5,
        text: `Inserting ${value} as the root node`
      };
      return true;
    }

    yield {
      node: parent,
      line: 6
    };
    if (value === parent.value) {
      yield {
        node: parent,
        line: 7,
        text: `${value} already exists in the tree`
      };
      return false; // Prevent duplicate values
    }
    
    yield {
      node: parent,
      line: 8
    };
    if (newNode.value < parent.value) {
      yield {
        node: parent,
        line: 9,
        text: `${value} < ${parent.value}; search left`
      };
          if (parent.left === null) {
            yield {
              node: parent,
              line: 10,
              text: `No value found; insert left`
            };
            parent.left = newNode;

            yield {
              node: parent,
              line : 11,
              text: `Inserted ${value} as left child of ${parent.value}`
            };
            return true;
          } else {
            yield *this.insert(value, parent.left);
            return;
          }
        } else {
          yield {
            node: parent,
            line: 16,
            text: `${value} > ${parent.value}; search right`
          };
          if (parent.right === null) {
            yield {
              node: parent,
              line: 17,
              text: `${value} > ${parent.value}; no value found; insert right`
            };
            parent.right = newNode;

            yield {
              node: parent,
              line: 18,
              text: `Inserted ${value} as right child of ${parent.value}`
            };
            return true;
          } else {
            yield * this.insert(value, parent.right);
            return;
          }
        }
  }
  
  // A visualized recursive deletion
  *delete(value, node = this.root) {
    if (node === null) {
      yield {
        node: null,
        text: `${value} not found in tree`
      };

      return null;
    }
    
    //Search left or right until found
    if (node.value > value) {
      yield {
        node: node,
        text: `${value} < ${node.value}; search left`
      };

      node.left = yield *this.delete(value, node.left);
    } else if (node.value < value) {
      yield {
        node: node,
        text: `${value} > ${node.value}; search right`
      };

      node.right = yield *this.delete(value, node.right);
    } else {
      yield {
        node: node,
        text: `Found ${value}; delete node`
      };

      // Three delete cases

      // 0 children
      if (node.left === null && node.right === null) {
        yield {
          node: node,
          text: `Node has no children; delete node`
        };

        if (node === this.root) {
          this.root = null;
        }

        return null;
      }

      // 1 child, left or right
      if (node.left === null) {
        yield {
          node: node,
          text: `Node has no left child; replace with right child`
        };
        
        if (node === this.root) {
          this.root = node.right;
        }

        return node.right;
      }

      if (node.right === null) {
        yield {
          node: node,
          text: `Node has no right child; replace with left child`
        };

        if (node === this.root) {
          this.root = node.left;
        }

        return node.left;
      }

      // 2 children
      yield {
        node: node,
        text: `Node has two children; replace with successor`
      };

      // Currently picks in order successor
      // Modify to pick the tallest tree to keep the tree balanced.
      let successor = node.right;
      while (successor.left !== null) {
        successor = successor.left;
      }

      node.value = successor.value;
      node.right = yield *this.delete(successor.value, node.right);
    }

    return node;
  }

// A visualizd iterative selection by rank algorithm, 1-based index for understanding.
*selectByRank(k, root = this.root) {
  if (root === null) {
    yield { node: null, text: "Tree is empty" };
    return null;
  }

  const size = this._getSize(root);
  if (k <= 0 || k > size) {
    yield { node: null, text: `Rank should be between 1 and ${size} (tree size, inclusive)` };
    return null;
  }

  let remainingRank = k;
  let current = root;

  while (current !== null) {
    const leftSize = current.left === null ? 0 : this._getSize(current.left);
    const currentRank = leftSize + 1;
    // For informational purposes, always show overall rank of node
    const overallCurrentRank = currentRank + (k - remainingRank);

    if (remainingRank === currentRank) {
      yield {
        node: current,
        text: `Found node with rank ${k}: ${current.value}`
      };
      return current;
    }

    if (remainingRank < currentRank) {
      yield {
        node: current,
        text: `Checking for rank ${k}: current rank ${overallCurrentRank} > ${k}; search left`
      };
      current = current.left;
    } else {
      yield {
        node: current,
        text: `Checking for rank ${k}: current rank ${overallCurrentRank} < ${k}; search right`
      };
      remainingRank -= currentRank;
      current = current.right;
    }
  }

  // Rank not found in tree
  // Should never actually reach here since we check for valid rank at the beginning, but just in case
  yield {
    node: null,
    text: `Rank ${k} not found in tree`
  };
  return null;
}

  // Helper function to get the size of a subtree using node as it's root
  _getSize(node) {
    if (node === null) {
      return 0;
    }
    return 1 + this._getSize(node.left) + this._getSize(node.right);
  }

  // Barebones recursive BST Insert algorithm for generating trees.
  _insert(value, parent = this.root) {
    const newNode = new Node(value);

    if (this.root === null) {
      this.root = newNode;
      return true;
    }

    if (value === parent.value) {
      return false; // Prevent duplicate values
    }
    
    if (newNode.value < parent.value) {
          if (parent.left === null) {
            parent.left = newNode;
            return true;
          } else {
            return this._insert(value, parent.left);
          }
        } else {
          if (parent.right === null) {
            parent.right = newNode;
            return true;
          } else {
            return this._insert(value, parent.right);
          }
        }
  }
}
