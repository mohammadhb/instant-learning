import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { LEARNING_SITES } from '../data/sites';

describe('Instant Learning Gallery App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    document.documentElement.classList.remove('dark');
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders all 27 curated learning websites with title, tagline, and 4-slide carousels', () => {
    render(<App />);
    expect(screen.getByTestId('results-count')).toHaveTextContent(
      `Showing ${LEARNING_SITES.length} sites`
    );

    const wksCard = screen.getByTestId('site-card-well-kept-secrets');
    expect(within(wksCard).getByText('Well-Kept Secrets')).toBeInTheDocument();
    expect(within(wksCard).getByText(/world’s systems are kept secure/i)).toBeInTheDocument();
    expect(within(wksCard).getByText('1/4')).toBeInTheDocument();

    const fableCard = screen.getByTestId('site-card-fable-rover');
    expect(within(fableCard).getByText('ER-6 Terrain Explorer')).toBeInTheDocument();
    expect(within(fableCard).getByText(/engineering sheet/i)).toBeInTheDocument();

    const regexCard = screen.getByTestId('site-card-regexlearn');
    expect(within(regexCard).getByText('Regex Learn')).toBeInTheDocument();
  });

  it('supports Instagram-style multi-photo carousel navigation (next, prev, dots) directly on a card', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-well-kept-secrets');
    expect(within(card).getByText('1/4')).toBeInTheDocument();

    await user.click(
      within(card).getByRole('button', { name: /Next image for Well-Kept Secrets/i })
    );
    expect(within(card).getByText('2/4')).toBeInTheDocument();

    await user.click(within(card).getByRole('tab', { name: /View slide 4:/i }));
    expect(within(card).getByText('4/4')).toBeInTheDocument();

    await user.click(
      within(card).getByRole('button', { name: /Previous image for Well-Kept Secrets/i })
    );
    expect(within(card).getByText('3/4')).toBeInTheDocument();
  });

  it('filters by Simulators category, sorts within it, and searches live', async () => {
    const user = userEvent.setup();
    render(<App />);

    const categoryNav = screen.getByRole('navigation', { name: /Learning categories/i });
    await user.click(within(categoryNav).getByRole('button', { name: /Simulators/i }));
    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 3 sites');

    await user.click(screen.getByRole('button', { name: /Sort by:/i }));
    await user.click(screen.getByRole('option', { name: /Alphabetical/i }));
    const sortedCards = screen.getAllByTestId(/^site-card-/);
    expect(sortedCards[0]).toHaveAttribute('data-testid', 'site-card-fable-rover');

    const searchInput = screen.getByRole('searchbox', { name: /Search learning websites/i });
    await user.type(searchInput, 'consensus');
    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 1 site');
    expect(screen.getByTestId('site-card-systemdesignsimulator')).toBeInTheDocument();
  });

  it('supports saving bookmarks and toggling Saved only view', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-explainshell');
    await user.click(within(card).getByRole('button', { name: /Save explainshell/i }));

    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('button', { name: /Saved/i }));
    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 1 site');
    expect(screen.getByTestId('site-card-explainshell')).toBeInTheDocument();
  });

  it('opens and closes the expanded detail modal with full description and external link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-ciechanowski');
    await user.click(
      within(card).getByRole('button', { name: /Expand Bartosz Ciechanowski gallery/i })
    );

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Bartosz Ciechanowski')).toBeInTheDocument();
    expect(within(dialog).getByText(/mechanical watches, bicycles, GPS/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Visit Website/i })).toHaveAttribute(
      'href',
      'https://ciechanow.ski/'
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('switches between Grid and By Category grouped layout via the Filters popover', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('grid-gallery')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Filters/i }));
    await user.click(screen.getByRole('button', { name: /By Category/i }));
    expect(screen.getByTestId('grouped-gallery')).toBeInTheDocument();
  });

  it('toggles dark mode and persists the choice', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    await user.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('instant-learning:theme')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /Switch to light mode/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('shows the animated logo splash screen on initial load', () => {
    render(<App />);
    expect(screen.getByTestId('splash-screen')).toBeInTheDocument();
  });

  it('uses custom Dropdown components instead of native HTML select elements in Filters', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: /Filters/i }));
    expect(container.querySelectorAll('select')).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: /Filter by difficulty level/i }));
    const listbox = screen.getByRole('listbox', { name: /Difficulty level options/i });
    await user.click(within(listbox).getByRole('option', { name: 'Beginner' }));

    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 8 sites');
  });

  it('lazy-loads preview images with a blur effect that clears on load', () => {
    render(<App />);
    const card = screen.getByTestId('site-card-well-kept-secrets');
    const firstImg = within(card).getAllByRole('img')[0];

    expect(firstImg).toHaveAttribute('loading', 'lazy');
    expect(firstImg.className).toContain('blur-md');

    fireEvent.load(firstImg);
    expect(firstImg.className).toContain('blur-0');
  });

  it('animates category switches directionally with a sliding active pill', async () => {
    const user = userEvent.setup();
    render(<App />);

    const categoryNav = screen.getByRole('navigation', { name: /Learning categories/i });
    expect(within(categoryNav).getByTestId('category-active-pill')).toBeInTheDocument();
    expect(screen.getByTestId('grid-gallery')).toHaveAttribute('data-slide-direction', 'none');

    // Moving forward along the category tabs triggers "next" slide direction
    await user.click(within(categoryNav).getByRole('button', { name: /Simulators/i }));
    expect(screen.getByTestId('grid-gallery')).toHaveAttribute('data-slide-direction', 'next');

    // Moving backward along the category tabs triggers "prev" slide direction
    await user.click(within(categoryNav).getByRole('button', { name: /Discover/i }));
    expect(screen.getByTestId('grid-gallery')).toHaveAttribute('data-slide-direction', 'prev');
  });

  it('displays live GitHub star and fork counts in the header and footer', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ stargazers_count: 142, forks_count: 28 }),
    } as Response);

    render(<App />);

    expect(await screen.findByTestId('github-stars-count')).toHaveTextContent('142');
    expect(screen.getByTestId('github-forks-count')).toHaveTextContent('28');

    const header = screen.getByRole('banner');
    expect(
      within(header).getByRole('link', { name: /Star Instant Learning on GitHub/i })
    ).toHaveAttribute('href', 'https://github.com/mohammadhb/instant-learning');
    expect(
      within(header).getByRole('link', { name: /Fork Instant Learning on GitHub/i })
    ).toHaveAttribute('href', 'https://github.com/mohammadhb/instant-learning/fork');
  });
});
