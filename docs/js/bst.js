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
    yield {
      node: node,
      line: 1
    };

    yield {
      node: node,
      line: 2,
      text: `Deleting ${value} starting at node ${node ? node.value : "null"}`
    };
    if (node === null) {
      yield {
        node: null,
        line: 3,
        text: `${value} not found in this tree.`
      };

      return null;
    }
    
    yield { // highlight the comparison
      node: node,
      line: 4
    };
    //Search left or right until found
    if (node.value > value) {
      yield {
        node: node,
        line: 5,
        text: `${value} < ${node.value}; search left`
      };

      node.left = yield *this.delete(value, node.left);
    } else if (node.value < value) {
      yield { // highlight the comparison
        node: node,
        line: 6
      };

      yield {
        node: node,
        line: 7,
        text: `${value} > ${node.value}; search right`
      };

      node.right = yield *this.delete(value, node.right);
    } else {
      yield { // Highlight the else comparison
        node: node,
        line: 8,
        text: `Found ${value}; check if has 0, 1, or 2 childeren`
      };

      yield { // Highlight the case check section
        node: node,
        line: 9
      };

      // Three delete cases
      // no children
      if (node.left === null && node.right === null) {
        yield {
          node: node,
          line: 10,
          text: `Node has no children; delete node`
        };
        if (node === this.root) {

        yield {
          node: node,
          line: 11
        };
          this.root = null;
        }

        yield {
          node: node,
          line: 12
        };
        return null;
      }

      yield { // one child
        node: node,
        line: 13
      };
      // 1 child, left or right
      if (node.left === null) {
        yield {
          node: node,
          line: 14,
          text: `Node has no left child; replace with right child`
        };
        
        if (node === this.root) {
          yield {
            node: node,
            line: 15
          };
          this.root = node.right;
        }
      
        yield {
          node: node,
          line: 16
        };
        return node.right;
      }

      yield {
        node: node,
        line: 17
      };
      if (node.right === null) {
        yield {
          node: node,
          line: 18,
          text: `Node has no right child; replace with left child`
        };

        if (node === this.root) {
          yield {
            node: node,
            line: 19
          };
          this.root = node.left;
        }

        yield {
          node: node,
          line: 20
        };
        return node.left;
      }

      // 2 children
      yield {
        node: node,
        line: 21,
        text: `Node has two children; choose replacement based on which subtree is taller`
      };

      const leftH = this._getHeight(node.left);
      const rightH = this._getHeight(node.right);
      
      yield{
        node: node,
        line: 22,
        text: `Left subtree height: ${leftH}, Right subtree height: ${rightH}`
      }

      if (leftH > rightH) {
        let predecessor = node.left;
        while (predecessor.right !== null) {
          predecessor = predecessor.right;
        }

        const newValue = predecessor.value;
        yield {
          node: node,
          line: 23,
          text: `Predecessor found: ${newValue}; replace ${node.value} with ${newValue}`
        };

        yield {
          node: node,
          line: 24,
          text: `Set ${node.value} to ${newValue}`
        };
        node.value = newValue;

        yield {
          node: node,
          line: 25,
          text: `Delete predecessor ${newValue} from left subtree`
        };
        node.left = yield *this.delete(predecessor.value, node.left);
      } else {
        yield {
          node: node,
          line: 26,
          text: `Right subtree is taller or equal; find successor`
        };

        let successor = node.right;
        while (successor.left !== null) {
          successor = successor.left;
        }
        const newValue = successor.value;

        yield {
          node: node,
          line: 27,
          text: `Successor found: ${newValue}; replace ${node.value} with ${newValue}`
        };

        yield {
          node: node,
          line: 28,
          text: `Set ${node.value} to ${newValue}`
        };
        node.value = newValue;

        yield {
          node: node,
          line: 29,
          text: `Delete successor ${newValue} from right subtree`
        };
        node.right = yield *this.delete(successor.value, node.right);
      }
    }

    yield {
      node: node,
      line: 30
    }
    return node;
  }

// A visualized iterative selection by rank algorithm, 1-based index for understanding.
*selectByRank(k, root = this.root) {
  yield {
    node: root,
    line: 1
  };

  yield {
    node: root,
    line: 2,
    text: `Searching for rank ${k} starting at root`
  };
  if (root === null) {
    yield { node: null, line: 3, text: "Tree is empty" };
    return null;
  }

  yield {
    node: root,
    line: 4
  };
  const size = this._getSize(root);

  yield {
    node: root,
    line: 5,
    text: `Tree size is ${size}`
  };
  if (k <= 0 || k > size) {
    yield { node: null, line: 6, text: `Enter a number between 1 and ${size} (tree size, inclusive)` };
    return null;
  }

  yield {node: root, line: 7};
  let remainingRank = k;
  yield {node: root, line: 8, text: `Searching for rank ${k} starting at root`};
  let current = root;

  yield {node: root, line: 9};
  while (current !== null) {
    yield {node: current, line: 10};
    const leftSize = current.left === null ? 0 : this._getSize(current.left);
    yield {node: current, line: 11, text: `Current node ${current.value} has left subtree size ${leftSize}`};
    const currentRank = leftSize + 1;
    // For informational purposes, always show overall rank of node
    yield {node: current, line: 12};
    const overallCurrentRank = currentRank + (k - remainingRank);

    yield {node: current, line: 13, text: `Current node ${current.value} has overall rank ${overallCurrentRank} in the tree`};
    if (remainingRank === currentRank) {
      yield {
        node: current,
        line: 14,
        text: `Found node with rank of ${k}: ${current.value}`
      };
      return current;
    }

    yield {node: current, line: 15};
    if (remainingRank < currentRank) {
      yield {
        node: current,
        line: 16,
        text: `Checking for rank ${k}: current rank ${overallCurrentRank} > ${k}; search left`
      };
      current = current.left;
    } else {
      yield {node: current, line: 17}; // Highlight the else comparison

      yield {
        node: current,
        line: 18,
        text: `Checking for rank ${k}: current rank ${overallCurrentRank} < ${k}; search right`
      };
      remainingRank -= currentRank;

      yield {node: current, line: 19};
      current = current.right;
    }
  }

  // Rank not found in tree
  // Should never actually reach here since we check for valid rank at the beginning, but just in case
  yield {
    node: null,
    line: 20,
    text: `Rank ${k} not found in tree`
  };
  return null;
}

  // Helper function to get the height of a subtree using node as it's root
  _getHeight(node) {
    if (node === null) return 0;

    return 1 + Math.max(
      this._getHeight(node.left),
      this._getHeight(node.right)
    );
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
