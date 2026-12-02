import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { toast } = vi.hoisted(() => ({ toast: vi.fn() }));
vi.mock('../../../hooks/use-toast', () => ({ useToast: () => ({ toast }) }));
vi.mock('../../../hooks/useSmartAI', () => ({
  useSmartAI: () => ({
    smartCategorizeAndTag: vi.fn(),
    smartQualifyLead: vi.fn(),
    smartBulkAnalysis: vi.fn(),
    analyzing: false,
    enriching: false,
    results: {},
    errors: {},
  }),
  useTaskOptimization: () => ({ getRecommendations: () => null, getInsights: () => null, performance: { totalTasks: 0, overallSuccessRate: 0, avgResponseTime: 0, modelPerformance: [] } }),
}));
vi.mock('../../../services/openai-batch-api.service', () => ({ batchAPIService: { subscribe: () => () => {} } }));

import { SmartAIControls } from '../SmartAIControls';
import { useContactStore } from '../../../hooks/useContactStore';

describe('SmartAIControls on the dashboard (no contact passed in)', () => {
  beforeEach(() => toast.mockReset());

  it('asks for a contact, then saves the score through the contact store', async () => {
    const scoreContact = vi.fn(async () => 87);
    useContactStore.setState({
      contacts: { c1: { id: 'c1', name: 'Jane Doe', company: 'Acme' } },
      scoreContact,
    } as any);
    render(<SmartAIControls />);

    expect(screen.queryByRole('button', { name: /Run Smart Scoring/ })).toBeNull();
    fireEvent.change(screen.getByLabelText(/Choose a contact/), { target: { value: 'c1' } });
    fireEvent.click(screen.getByRole('button', { name: /Run Smart Scoring/ }));

    await waitFor(() => expect(scoreContact).toHaveBeenCalledWith('c1'));
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: 'Contact scored', description: 'Jane Doe: 87/100' }));
  });

  it('explains what to do when there are no contacts', () => {
    useContactStore.setState({ contacts: {} } as any);
    render(<SmartAIControls />);
    expect(screen.getByText(/Add a contact first/)).toBeTruthy();
  });
});
