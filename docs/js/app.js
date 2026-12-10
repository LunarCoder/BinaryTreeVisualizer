// The main index.html script for BST Visualizer.

// Imports
import { BinarySearchTree } from "./bst.js";
import {drawTree, highlightNode, unhighlightNode} from "./drawer.js";
import { PSEUDOCODE, ALG_GITHUB} from "./pseudocode.js";

// HTML element links
const input = document.getElementById("valueInput");
const clearButton = document.getElementById("clear");
const randomButton = document.getElementById("random");
const code = document.getElementById("code");
const description = document.getElementById("description");
const speed = document.getElementById("speed");
let delay = 5000 - speed.value; //all in ms

const searchButton = document.getElementById("search");
const insertButton = document.getElementById("insert");
const deleteButton = document.getElementById("delete");
const selByRankButton = document.getElementById("selByRank");

// Initial tree and random tree configuration
const initialTreeSize = 10; // Number of nodes in the initial random tree
const minValue = 0; // Minimum value for random nodes
//const maxValue = 100; // Maximum value for random nodes

// Helper sleep function for async operations
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function randomTree(tree, initialSize = 10, minValue = 0) {
  const maxValue = initialSize * 8; // Set maxValue based on initialSize
  let generatedValues = [];
  for (let i = 0; i < initialSize; i++) {
    let val = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    while (generatedValues.includes(val)) {
      val = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    }
    console.log(`Generated unique value: ${val}`);
    generatedValues.push(val);
    tree._insert(val);
  }
}

// Initial example tree to display when the page is loaded
// Calls the bare-bone insert function because we don't need highlighting for that
console.log("Drawing initial tree..");
const initialTree = new BinarySearchTree();
randomTree(initialTree, initialTreeSize, minValue);
let nodes = drawTree(initialTree, document.getElementById("bst"));


// Assign buttons to their respective algorithm functions
searchButton.addEventListener("click", () => {
  const value = parseInt(input.value);

  if (!isNaN(value)) {
    visualSearch(initialTree, value);
  } else {
    alert("Please enter a valid number.");
  }

  input.value = "";
});

insertButton.addEventListener("click", async () => {
  const value = parseInt(input.value);

  if (!isNaN(value)) {
    await visualInsert(initialTree, value);

    nodes = drawTree(initialTree, document.getElementById("bst"));
  } else {
    alert("Please enter a valid number.");
  }

  input.value = "";
});

deleteButton.addEventListener("click", async () => {
  const value = parseInt(input.value);

  if (!isNaN(value)) {
    await visualDelete(initialTree, value);

    nodes = drawTree(initialTree, document.getElementById("bst"));
  } else {
    alert("Please enter a valid number.");
  }

  input.value = "";
})

selByRankButton.addEventListener("click", async () => {
  const value = parseInt(input.value);
  if (!isNaN(value)) {
    await visualSelectByRank(initialTree, value);
  } else {
    alert("Please enter a valid number.");
  }

  input.value = "";
});

// Clear tree and code view.
clearButton.addEventListener("click", () => {
  initialTree.clear();
  nodes = drawTree(initialTree, document.getElementById("bst"));

  code.replaceChildren();
  description.textContent = "Awaiting algorithm execution...";
});

// Optionally adds a tree size from the input field, or generates a random tree of the default size.
randomButton.addEventListener("click", () => {
  initialTree.clear();
  
  const value = parseInt(input.value);

  if (!isNaN(value)) {
    randomTree(initialTree, value, minValue);
  } else {
    randomTree(initialTree, initialTreeSize, minValue);
  }

  nodes = drawTree(initialTree, document.getElementById("bst"));

  code.replaceChildren();
  description.textContent = `Generated tree with size ${initialTree._getSize(initialTree.root)}. Awaiting algorithm execution...`;
  input.value = "";
});

speed.addEventListener("input", () => {
  // As the slider goes up, the delay goes down in ms (faster)
  // Max speed is no delay
  delay = 5000 - speed.value;
  const speedValue = document.getElementById("speedValue");
  speedValue.textContent = `Current speed: ${delay / 1000} second${delay / 1000 !==  1 ? "s" : ""}`;
});


// Visual functions to interface with the BST generator functions for each algorithm
async function visualSearch(tree, value) {
  const steps = tree.search(value);

  await visualizeSteps(steps, "search");

}

async function visualInsert(tree, value) {
  const steps = tree.insert(value);

  await visualizeSteps(steps, "insert");
}

async function visualDelete(tree, value) {
  const steps = tree.delete(value);

  await visualizeSteps(steps, "delete");
}

async function visualSelectByRank(tree, rank) {
  const steps = tree.selectByRank(rank);

  await visualizeSteps(steps, "selectByRank");
}

// Show pseudocode context
// (Pseudocode block, current highlighted line, and if applicable, description of the current step)
function showPseudocode(algorithm, currentLine, text = "") {
  code.replaceChildren();

  // Create pseudocode block in html element with highlighted current line
  PSEUDOCODE[algorithm].forEach((line, index) => {
    const lineElement = document.createElement("span");
    lineElement.className = "code-line";
    lineElement.textContent = line;

    if (index + 1 === currentLine) {
      lineElement.classList.add("highlighted");
    }

    code.appendChild(lineElement);
  });
  
  // Add a link to the GitHub source for the current algorithm
  const githubLink = document.createElement("a");
  githubLink.href = ALG_GITHUB[algorithm];
  githubLink.textContent = "View on GitHub";
  githubLink.style.color = "#2ad8ff";
  code.appendChild(githubLink);
  
  // Set xtra description of the current step, if applicable
  if (text.length > 0) {
    description.textContent = text;
  }
}

// Handle the steps of a generator function
// Highlight node, show pseudocode, and delay before next step.
async function visualizeSteps(_steps, algorithm) {
  for await (const step of _steps) {
    const node = step.node;
    const pseudo = step.text ? step.text : "";

    if (!(node === null)) {
      highlightNode(nodes[node.value].nodeElement);
      showPseudocode(algorithm, step.line, pseudo);
      await sleep(delay);
      unhighlightNode(nodes[node.value].nodeElement);

    } else {
      showPseudocode(algorithm, step.line, pseudo);
      await sleep(delay);
    }
  }
}
