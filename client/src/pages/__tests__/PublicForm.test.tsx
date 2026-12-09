import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import React from 'react';
import PublicForm from '../PublicForm';

const form = {
  id: 'f1',
  title: 'Feedback',
  description: 'Tell us',
  fields: [
    { id: 'n', type: 'text', label: 'Name', required: true },
    { id: 'r', type: 'rating', label: 'Rate us', required: false },
  ],
};
let calls: { url: string; method: string; body?: string }[];
let postStatus = 201;

beforeEach(() => {
  calls = [];
  postStatus = 201;
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method ?? 'GET', body: init?.body as string | undefined });
      if (!init?.method)
        return {
          ok: url.endsWith('/missing') ? false : true,
          json: async () =>
            url.endsWith('/missing') ? { error: 'This form is not available' } : form,
        };
      return {
        ok: postStatus < 400,
        json: async () => (postStatus < 400 ? { success: true } : { error: '"Name" is required' }),
      };
    })
  );
});

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/f/:formId" element={<PublicForm />} />
      </Routes>
    </MemoryRouter>
  );

describe('PublicForm', () => {
  it('shows the form and sends the answers', async () => {
    const user = userEvent.setup();
    renderAt('/f/f1');
    await user.type(await screen.findByLabelText(/Name/), 'Ann');
    await user.click(screen.getByLabelText('4'));
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    await screen.findByText(/your answers were sent/i);
    const post = calls.find((c) => c.method === 'POST')!;
    expect(post.url).toBe('/api/public/forms/f1/responses');
    expect(JSON.parse(post.body!)).toEqual({ answers: { n: 'Ann', r: 4 } });
  });

  it('shows the server message when the answers are rejected', async () => {
    postStatus = 400;
    const user = userEvent.setup();
    renderAt('/f/f1');
    await user.click(await screen.findByRole('button', { name: 'Submit' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('"Name" is required');
  });

  it('says so when the form is not available', async () => {
    renderAt('/f/missing');
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('This form is not available')
    );
  });
});
