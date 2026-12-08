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

  it('renders all 27 curated learning websites with title, description, and 4-slide carousels', () => {
    render(<App />);
    expect(screen.getByTestId('results-count')).toHaveTextContent(
      `Showing ${LEARNING_SITES.length} sites`
    );

    const wksCard = screen.getByTestId('site-card-well-kept-secrets');
    expect(within(wksCard).getByText('Well-Kept Secrets')).toBeInTheDocument();
    expect(within(wksCard).getByText(/quantum computers/i)).toBeInTheDocument();
    expect(within(wksCard).getByText('1/4')).toBeInTheDocument();

    const fableCard = screen.getByTestId('site-card-fable-rover');
    expect(within(fableCard).getByText('ER-6 Terrain Explorer')).toBeInTheDocument();
    expect(within(fableCard).getByText(/rocker-bogie rover/i)).toBeInTheDocument();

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
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Simulators');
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

  it('opens and closes the expanded detail modal with real external link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const card = screen.getByTestId('site-card-ciechanowski');
    await user.click(
      within(card).getByRole('button', { name: /Expand Bartosz Ciechanowski gallery/i })
    );

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Bartosz Ciechanowski')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Visit Website/i })).toHaveAttribute(
      'href',
      'https://ciechanow.ski/'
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
