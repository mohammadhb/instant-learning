import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';
import { LEARNING_SITES } from '../data/sites';

describe('Instant Learning Gallery App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('renders both real learning websites with title, description, and 4-slide carousels', () => {
    render(<App />);
    expect(screen.getByTestId('results-count')).toHaveTextContent(
      `Showing ${LEARNING_SITES.length} sites`
    );

    const wksCard = screen.getByTestId('site-card-well-kept-secrets');
    expect(within(wksCard).getByText('Well-Kept Secrets')).toBeInTheDocument();
    expect(within(wksCard).getByText(/quantum computers/i)).toBeInTheDocument();
    expect(within(wksCard).getByText('1/4')).toBeInTheDocument();

    const dtsCard = screen.getByTestId('site-card-designed-to-scale');
    expect(within(dtsCard).getByText('Designed to Scale')).toBeInTheDocument();
    expect(within(dtsCard).getByText(/load balancing, caching, sharding/i)).toBeInTheDocument();
    expect(within(dtsCard).getByText('1/4')).toBeInTheDocument();
  });

  it('supports Instagram-style multi-photo carousel navigation (next, prev, dots) directly on a card', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-well-kept-secrets');
    expect(within(card).getByText('1/4')).toBeInTheDocument();

    // Click Next button
    await user.click(
      within(card).getByRole('button', { name: /Next image for Well-Kept Secrets/i })
    );
    expect(within(card).getByText('2/4')).toBeInTheDocument();

    // Jump via pagination dot to slide 4
    await user.click(within(card).getByRole('tab', { name: /View slide 4:/i }));
    expect(within(card).getByText('4/4')).toBeInTheDocument();

    // Click Previous button
    await user.click(
      within(card).getByRole('button', { name: /Previous image for Well-Kept Secrets/i })
    );
    expect(within(card).getByText('3/4')).toBeInTheDocument();
  });

  it('filters by category, sorts results, and searches live', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Sort A–Z (Designed to Scale comes before Well-Kept Secrets)
    await user.click(screen.getByRole('button', { name: /Sort by:/i }));
    await user.click(screen.getByRole('option', { name: /Alphabetical/i }));
    const sortedCards = screen.getAllByTestId(/^site-card-/);
    expect(sortedCards[0]).toHaveAttribute('data-testid', 'site-card-designed-to-scale');

    // Filter to Security & Cryptography via CategoryBar
    const categoryNav = screen.getByRole('navigation', { name: /Learning categories/i });
    await user.click(within(categoryNav).getByRole('button', { name: /Security & Cryptography/i }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Security & Cryptography');
    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 1 site');
    expect(screen.getByTestId('site-card-well-kept-secrets')).toBeInTheDocument();

    // Search for a non-matching term inside that category
    const searchInput = screen.getByRole('searchbox', { name: /Search learning websites/i });
    await user.type(searchInput, 'sharding');
    expect(screen.getByText(/No matching learning sites/i)).toBeInTheDocument();
  });

  it('supports saving bookmarks and toggling Saved only view', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-designed-to-scale');
    await user.click(within(card).getByRole('button', { name: /Save Designed to Scale/i }));

    // Toggle Saved filter in header
    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('button', { name: /Saved/i }));
    expect(screen.getByTestId('results-count')).toHaveTextContent('Showing 1 site');
    expect(screen.getByTestId('site-card-designed-to-scale')).toBeInTheDocument();
  });

  it('opens and closes the expanded detail modal with real external link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-designed-to-scale');
    await user.click(
      within(card).getByRole('button', { name: /Expand Designed to Scale gallery/i })
    );

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Designed to Scale')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Visit Website/i })).toHaveAttribute(
      'href',
      'https://designed-to-scale.vercel.app/'
    );

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('switches between Grid and By Category grouped gallery layout', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('grid-gallery')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /By Category/i }));
    expect(screen.getByTestId('grouped-gallery')).toBeInTheDocument();
  });
});
