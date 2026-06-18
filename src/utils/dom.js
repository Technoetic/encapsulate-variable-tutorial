export function createElement(tagName, options = {}) {
  const element = document.createElement(tagName);
  const { className, text, attributes, children } = options;

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  if (attributes) {
    for (const [name, value] of Object.entries(attributes)) {
      if (value === false || value === null || value === undefined) {
        continue;
      }
      element.setAttribute(name, String(value));
    }
  }

  if (children) {
    element.append(...children);
  }

  return element;
}

export function clearElement(element) {
  element.replaceChildren();
}

export function createSvgElement(tagName, options = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  const { className, text, attributes, children } = options;

  if (className) {
    element.setAttribute("class", className);
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  if (attributes) {
    for (const [name, value] of Object.entries(attributes)) {
      if (value === false || value === null || value === undefined) {
        continue;
      }
      element.setAttribute(name, String(value));
    }
  }

  if (children) {
    element.append(...children);
  }

  return element;
}
