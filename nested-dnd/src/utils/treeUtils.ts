import {type Item } from '../types/item';

// Find item in tree
export const findItem = (tree: Item[], id: string): Item | null => {
  for (const item of tree) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findItem(item.children, id);
      if (found) return found;
    }
  }
  return null;
};

// Remove item from tree and return it
export const removeItem = (tree: Item[], id: string): [Item[], Item | null] => {
  let removed: Item | null = null;
  const newTree = tree.filter(item => {
    if (item.id === id) {
      removed = item;
      return false;
    }
    if (item.children) {
      const [newChildren, childRemoved] = removeItem(item.children, id);
      item.children = newChildren;
      if (childRemoved) removed = childRemoved;
    }
    return true;
  });
  return [newTree, removed];
};

// Insert item under parent ID
export const insertItem = (tree: Item[], parentId: string | null, item: Item): Item[] => {
  if (parentId === null) return [...tree, item];

  return tree.map(node => {
    if (node.id === parentId) {
      node.children = node.children ? [...node.children, item] : [item];
    } else if (node.children) {
      node.children = insertItem(node.children, parentId, item);
    }
    return node;
  });
};

// Prevent circular reference
export const isDescendant = (parent: Item, id: string): boolean => {
  if (!parent.children) return false;
  for (const child of parent.children) {
    if (child.id === id || isDescendant(child, id)) return true;
  }
  return false;
};
