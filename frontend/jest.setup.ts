import '@testing-library/jest-dom';

class IntersectionObserverMock {
  callback: (entries: IntersectionObserverEntry[]) => void;
  constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
    this.callback = cb;
  }
  observe() {
    this.callback([{ isIntersecting: true } as IntersectionObserverEntry]);
  }
  disconnect() {}
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(global as any).IntersectionObserver = IntersectionObserverMock;
