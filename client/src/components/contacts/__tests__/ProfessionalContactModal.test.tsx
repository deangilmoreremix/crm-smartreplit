import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { toast } = vi.hoisted(() => ({ toast: vi.fn() }));
vi.mock('../../../hooks/use-toast', () => ({ useToast: () => ({ toast }) }));

import ProfessionalContactModal from '../ProfessionalContactModal';
import { useContactStore } from '../../../hooks/useContactStore';

const contact = { id: 'c1', name: 'Jane Doe', firstName: 'Jane', lastName: 'Doe', email: 'jane@x.com' } as any;

describe('ProfessionalContactModal AI buttons', () => {
  beforeEach(() => {
    toast.mockReset();
    useContactStore.setState({ contacts: { c1: contact } } as any);
  });

  it('enriches, shows a success message and the new data while open', async () => {
    useContactStore.setState({
      enrichContact: vi.fn(async (id: string) => {
        useContactStore.setState((s: any) => ({ contacts: { ...s.contacts, [id]: { ...s.contacts[id], position: 'Chief Revenue Officer' } } }));
      }),
    } as any);
    render(<ProfessionalContactModal isOpen onClose={() => {}} contact={contact} mode="view" />);
    fireEvent.click(screen.getByRole('button', { name: /Enrich Data/ }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: 'Contact enriched' })));
    expect(screen.getByDisplayValue('Chief Revenue Officer')).toBeTruthy();
  });

  it('shows the server error when AI analysis fails', async () => {
    useContactStore.setState({
      analyzeContact: vi.fn(async () => {
        throw new Error('Add your OpenAI API key in Settings → API Keys');
      }),
    } as any);
    render(<ProfessionalContactModal isOpen onClose={() => {}} contact={contact} mode="view" />);
    fireEvent.click(screen.getByRole('button', { name: /AI Analysis/ }));
    await waitFor(() =>
      expect(toast).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'AI analysis failed', variant: 'destructive', description: expect.stringMatching(/API key/) })
      )
    );
  });

  it('Edit switches the modal to edit mode', () => {
    render(<ProfessionalContactModal isOpen onClose={() => {}} contact={contact} mode="view" />);
    fireEvent.click(screen.getByRole('button', { name: /^Edit$/ }));
    expect(screen.getByText('Edit Contact')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Save Changes/ })).toBeTruthy();
  });
});
