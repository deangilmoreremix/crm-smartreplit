import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { toast } = vi.hoisted(() => ({ toast: vi.fn() }));
vi.mock('../../../hooks/use-toast', () => ({ useToast: () => ({ toast }) }));

import ContactsBoard from '../ContactsBoard';
import { useContactStore } from '../../../hooks/useContactStore';

describe('ContactsBoard contact actions', () => {
  beforeEach(() => {
    toast.mockReset();
    useContactStore.setState({
      contacts: { c1: { id: 'c1', name: 'Jane Doe', company: 'Acme', status: 'lead', email: 'j@acme.com' } },
    } as any);
  });

  it('Open shows the contact modal with its AI buttons', () => {
    render(<ContactsBoard />);
    fireEvent.click(screen.getByRole('button', { name: 'Open Jane Doe' }));
    expect(screen.getByText('Contact Details')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Enrich Data/ })).toBeTruthy();
  });

  it('Enrich runs enrichment and reports the result', async () => {
    const enrichContact = vi.fn(async () => {});
    useContactStore.setState({ enrichContact } as any);
    render(<ContactsBoard />);
    fireEvent.click(screen.getByRole('button', { name: 'Enrich Jane Doe' }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: 'Contact enriched' })));
    expect(enrichContact).toHaveBeenCalledWith('c1');
  });

  it('loads contacts when opened directly with an empty store', () => {
    const fetchContacts = vi.fn(async () => {});
    useContactStore.setState({ contacts: {}, fetchContacts } as any);
    render(<ContactsBoard />);
    expect(fetchContacts).toHaveBeenCalledTimes(1);
  });
});
