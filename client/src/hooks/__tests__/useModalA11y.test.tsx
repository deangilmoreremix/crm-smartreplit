import React, { useState } from 'react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DialogPanel } from '../../components/ui/DialogPanel';

const Harness = ({ onClose = () => {} }: { onClose?: () => void }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>open</button>
      {open && (
        <DialogPanel
          label="First"
          onClose={() => {
            onClose();
            setOpen(false);
          }}
        >
          <input aria-label="name" />
          <button>save</button>
        </DialogPanel>
      )}
    </div>
  );
};

describe('DialogPanel / useModalA11y', () => {
  beforeAll(() => {
    // jsdom does no layout, so every element reports no client rects; pretend they are all visible
    HTMLElement.prototype.getClientRects = function () {
      return [{}] as unknown as DOMRectList;
    };
  });

  it('is a labelled modal dialog and takes focus when it opens', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByText('open'));
    const dialog = screen.getByRole('dialog', { name: 'First' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveFocus();
  });

  it('closes on Escape and returns focus to the element that opened it', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    const opener = screen.getByText('open');
    await user.click(opener);
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(opener).toHaveFocus();
  });

  it('keeps Tab and Shift+Tab inside the dialog', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByText('open'));
    const input = screen.getByLabelText('name');
    const save = screen.getByText('save');
    await user.tab();
    expect(input).toHaveFocus();
    await user.tab();
    expect(save).toHaveFocus();
    await user.tab();
    expect(input).toHaveFocus();
    await user.tab({ shift: true });
    expect(save).toHaveFocus();
  });

  it('closes only the top-most of two dialogs opened one after another', async () => {
    const user = userEvent.setup();
    const closeOuter = vi.fn();
    const closeInner = vi.fn();
    const Stack = () => {
      const [inner, setInner] = useState(false);
      return (
        <DialogPanel label="Outer" onClose={closeOuter}>
          <button onClick={() => setInner(true)}>open inner</button>
          {inner && (
            <DialogPanel
              label="Inner"
              onClose={() => {
                closeInner();
                setInner(false);
              }}
            >
              <button>x</button>
            </DialogPanel>
          )}
        </DialogPanel>
      );
    };
    render(<Stack />);
    await user.click(screen.getByText('open inner'));
    await user.keyboard('{Escape}');
    expect(closeInner).toHaveBeenCalledTimes(1);
    expect(closeOuter).not.toHaveBeenCalled();
    await user.keyboard('{Escape}');
    expect(closeOuter).toHaveBeenCalledTimes(1);
  });

  it('does not steal focus back while the parent re-renders', async () => {
    const user = userEvent.setup();
    const Typing = () => {
      const [text, setText] = useState('');
      return (
        <DialogPanel label="Typing" onClose={() => {}}>
          <input aria-label="field" value={text} onChange={(e) => setText(e.target.value)} />
        </DialogPanel>
      );
    };
    render(<Typing />);
    const field = screen.getByLabelText('field');
    await user.click(field);
    await user.keyboard('abc');
    expect(field).toHaveValue('abc');
    expect(field).toHaveFocus();
  });
});
