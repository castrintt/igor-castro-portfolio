import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeaderNav } from '@/components/layout/HeaderNav';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { RiddleFooter } from '@/components/sections/RiddleFooter';
import { LocaleProvider } from '@/context/LocaleContext';
import { I18N } from '@/data/i18n';
import {
  PROFILE_IDENTITY,
  PROJECT_QUESTS,
  TECHNICAL_WEIGHT_GROUPS,
} from '@/data/portfolio';

function renderWithLocale(ui: ReactNode) {
  return render(<LocaleProvider>{ui}</LocaleProvider>);
}

describe('Portfolio US1 interactions', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('switches between PT and EN in HeaderNav and updates document language', async () => {
    const user = userEvent.setup();
    renderWithLocale(<HeaderNav />);

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(
      screen.getByRole('link', { name: I18N.pt.nav.quests }),
    ).toHaveAttribute('href', '#quests');
    expect(
      screen.getByRole('link', { name: I18N.pt.skipLink }),
    ).toHaveAttribute('href', '#main-content');

    const langButton = screen.getByRole('button', {
      name: I18N.pt.nav.languageToggleLabel,
    });
    await user.click(langButton);

    expect(document.documentElement.lang).toBe('en');
    expect(
      screen.getByRole('link', { name: I18N.en.nav.quests }),
    ).toBeInTheDocument();

    const switchBackButton = screen.getByRole('button', {
      name: I18N.en.nav.languageToggleLabel,
    });
    await user.click(switchBackButton);

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(
      screen.getByRole('link', { name: I18N.pt.nav.quests }),
    ).toBeInTheDocument();
  });

  it('filters #quests by technical weight with accessible aria-pressed state', async () => {
    const user = userEvent.setup();
    renderWithLocale(<QuestsSection />);

    const allButton = screen.getByRole('button', {
      name: I18N.pt.quests.filterAll,
    });
    const fullstackButton = screen.getByRole('button', {
      name: I18N.pt.quests.categories.fullstack,
    });

    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(fullstackButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(PROJECT_QUESTS.length);

    await user.click(fullstackButton);

    const expectedFullstackCount = PROJECT_QUESTS.filter(
      (quest) => quest.weightCategory === 'fullstack',
    ).length;

    expect(fullstackButton).toHaveAttribute('aria-pressed', 'true');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByRole('article')).toHaveLength(expectedFullstackCount);

    await user.click(allButton);
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(PROJECT_QUESTS.length);
  });

  it('supports WAI-ARIA tabs and ArrowLeft/ArrowRight keyboard navigation in #arsenal', async () => {
    const user = userEvent.setup();
    renderWithLocale(<ArsenalSection />);

    const tablist = screen.getByRole('tablist', {
      name: I18N.pt.arsenal.tabListLabel,
    });
    const tabs = within(tablist).getAllByRole('tab');
    expect(tabs).toHaveLength(TECHNICAL_WEIGHT_GROUPS.length);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');

    const initialPanel = screen.getByRole('tabpanel');
    expect(initialPanel).toHaveTextContent(
      TECHNICAL_WEIGHT_GROUPS[0].items[0].name,
    );

    tabs[0].focus();
    await user.keyboard('{ArrowRight}');

    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent(
      TECHNICAL_WEIGHT_GROUPS[1].items[0].name,
    );

    await user.keyboard('{ArrowLeft}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(tabs[tabs.length - 1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[tabs.length - 1]).toHaveFocus();
  });

  it('announces Doors of Durin riddle responses in an aria-live=polite region', async () => {
    const user = userEvent.setup();
    renderWithLocale(<RiddleFooter />);

    const input = screen.getByLabelText(I18N.pt.riddle.promptLabel);
    const submitButton = screen.getByRole('button', {
      name: I18N.pt.riddle.submitLabel,
    });

    await user.type(input, 'Gandalf');
    await user.click(submitButton);

    const statusRegion = screen.getByRole('status');
    expect(statusRegion).toHaveAttribute('aria-live', 'polite');
    expect(statusRegion).toHaveTextContent(I18N.pt.riddle.errorMessage);

    await user.clear(input);
    await user.type(input, 'Mellon');
    await user.click(submitButton);

    expect(statusRegion).toHaveTextContent(I18N.pt.riddle.successMessage);
  });

  it('copies email via navigator.clipboard and handles unavailable clipboard fallback safely', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    renderWithLocale(<RiddleFooter />);

    const copyButton = screen.getByRole('button', {
      name: new RegExp(I18N.pt.riddle.copyEmailLabel, 'i'),
    });
    await user.click(copyButton);

    expect(writeTextMock).toHaveBeenCalledWith(PROFILE_IDENTITY.email);
    expect(
      screen.getByText(I18N.pt.riddle.copiedEmailMessage),
    ).toBeInTheDocument();

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });

    await user.click(copyButton);
    expect(
      screen.getByText(I18N.pt.riddle.copyFallbackMessage),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: new RegExp(I18N.pt.riddle.cvPtLabel, 'i') }),
    ).toHaveAttribute('href', PROFILE_IDENTITY.cvPaths.pt);
    expect(
      screen.getByRole('link', { name: new RegExp(I18N.pt.riddle.cvEnLabel, 'i') }),
    ).toHaveAttribute('href', PROFILE_IDENTITY.cvPaths.en);
  });
});
