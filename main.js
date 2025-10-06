class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Add a node to the end
  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  }

  // Add a node to the beginning
  prepend(value) {
    const newNode = new Node(value, this.head);
    this.head = newNode;
  }

  // Return total number of nodes
  size() {
    let count = 0;
    let current = this.head;
    while (current !== null) {
      count++;
      current = current.nextNode;
    }
    return count;
  }

  // Return first node
  headNode() {
    return this.head;
  }

  // Return last node
  tail() {
    if (!this.head) return null;
    let current = this.head;
    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    return current;
  }

  // Get node at specific index
  at(index) {
    if (index < 0) return null;
    let current = this.head;
    let count = 0;

    while (current !== null) {
      if (count === index) return current;
      current = current.nextNode;
      count++;
    }
    return null; // Index out of bounds
  }

  // Remove the last node
  pop() {
    if (!this.head) return;

    if (!this.head.nextNode) {
      this.head = null;
      return;
    }

    let current = this.head;
    while (current.nextNode.nextNode !== null) {
      current = current.nextNode;
    }

    current.nextNode = null;
  }

  // Check if a value exists in the list
  contains(value) {
    let current = this.head;
    while (current !== null) {
      if (current.value === value) return true;
      current = current.nextNode;
    }
    return false;
  }

  // Return the index of the value
  find(value) {
    let index = 0;
    let current = this.head;
    while (current !== null) {
      if (current.value === value) return index;
      current = current.nextNode;
      index++;
    }
    return null;
  }

  // Convert the list into a string representation
  toString() {
    let str = "";
    let current = this.head;
    while (current !== null) {
      str += `(${current.value}) -> `;
      current = current.nextNode;
    }
    str += "null";
    return str;
  }

  // Insert value at specific index
  insertAt(value, index) {
    if (index < 0) return;

    if (index === 0) {
      this.prepend(value);
      return;
    }

    const prev = this.at(index - 1);
    if (!prev) return;

    const newNode = new Node(value, prev.nextNode);
    prev.nextNode = newNode;
  }

  // Remove node at specific index
  removeAt(index) {
    if (index < 0 || !this.head) return;

    if (index === 0) {
      this.head = this.head.nextNode;
      return;
    }

    const prev = this.at(index - 1);
    if (!prev || !prev.nextNode) return;

    prev.nextNode = prev.nextNode.nextNode;
  }
}
