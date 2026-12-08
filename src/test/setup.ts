import '@testing-library/jest-dom/vitest';

// Mock Element.prototype.scrollTo for jsdom carousel tests
if (typeof Element !== 'undefined' && !Element.prototype.scrollTo) {
  Element.prototype.scrollTo = function (options?: ScrollToOptions | number, y?: number) {
    if (typeof options === 'object' && options !== null) {
      if (typeof options.left === 'number') {
        this.scrollLeft = options.left;
      }
      if (typeof options.top === 'number') {
        this.scrollTop = options.top;
      }
    } else if (typeof options === 'number') {
      this.scrollLeft = options;
      if (typeof y === 'number') {
        this.scrollTop = y;
      }
    }
  };
}
