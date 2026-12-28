/** Class for utility functions */
export default class Util {
  /**
   * Find parent library instance.
   * @param {string} libraryName Libary name.
   * @param {object} start Field.
   * @returns {object|null} Library instance.
   */
  static findParentLibrary(libraryName = '', start = {}) {
    if (!start.parent) {
      return null;
    }

    if (
      typeof start.parent.currentLibrary === 'string' &&
      start.parent.currentLibrary.split(' ')[0] === `H5P.${libraryName}` &&
      Array.isArray(start.parent.children)
    ) {
      const found = start.parent.children.find((child) => {
        if (typeof child?.getMachineName !== 'function') {
          return false;
        }

        const machineName = child.getMachineName();
        return (typeof machineName === 'string' &&
          machineName.split('.')[1] === libraryName);
      });
      if (found) {
        return found;
      }
    }

    return Util.findParentLibrary(libraryName, start.parent);
  }

  /**
   * Decode HTML entities and strip HTML tags until none are left, so the result is safe as text and as HTML.
   * @param {string} input Text, may contain HTML and HTML entities.
   * @returns {string} Plain text.
   */
  static toPlainText(input) {
    if (typeof input !== 'string') {
      return '';
    }

    // Template content is inert, so no scripts or event handlers will run while parsing
    const template = document.createElement('template');

    let text = input;
    let previousText;
    do {
      previousText = text;
      template.innerHTML = previousText;
      text = template.content.textContent;
    } while (text !== previousText);

    return text;
  }
}
