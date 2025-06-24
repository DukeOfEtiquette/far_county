import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ScrollToTopButton from './ScrollToTopButton';

class IntersectionObserverMock {
  callback: (entries: IntersectionObserverEntry[]) => void;
  constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
    this.callback = cb;
  }
  observe() {
    this.callback([{ isIntersecting: false } as IntersectionObserverEntry]);
  }
  disconnect() {}
}

describe('ScrollToTopButton', () => {
  let originalIO: unknown;
  beforeEach(() => {
    originalIO = (global as unknown as { IntersectionObserver?: unknown })
      .IntersectionObserver;
    (
      global as unknown as { IntersectionObserver?: unknown }
    ).IntersectionObserver =
      IntersectionObserverMock as unknown as typeof IntersectionObserver;
    const nav = document.createElement('nav');
    nav.id = 'main-nav';
    document.body.appendChild(nav);
  });

  afterEach(() => {
    (
      global as unknown as { IntersectionObserver?: unknown }
    ).IntersectionObserver = originalIO as typeof IntersectionObserver;
    const nav = document.getElementById('main-nav');
    if (nav) nav.remove();
    cleanup();
  });

  it('shows button when navbar not visible', () => {
    render(<ScrollToTopButton theme="dark" />);
    expect(screen.getByLabelText('Scroll to top')).toBeInTheDocument();
  });

  it('scrolls to top on click', () => {
    const scrollSpy = jest.fn();
    (
      window as unknown as { scrollTo: (options: ScrollToOptions) => void }
    ).scrollTo = scrollSpy;
    render(<ScrollToTopButton theme="dark" />);
    fireEvent.click(screen.getByLabelText('Scroll to top'));
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
