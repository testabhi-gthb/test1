import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LoginForm from '../../frontend/src/components/LoginForm.jsx';

describe('Frontend smoke tests', () => {
  it('LoginForm renders username and password fields', () => {
    render(<LoginForm onLogin={() => {}} />);

    expect(screen.getByPlaceholderText('admin')).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('LoginForm shows remember-me checkbox', () => {
    render(<LoginForm onLogin={() => {}} />);

    expect(screen.getByLabelText(/remember my username/i)).toBeInTheDocument();
  });

  it('LoginForm renders TestDesk heading', () => {
    render(<LoginForm onLogin={() => {}} />);

    expect(screen.getByRole('heading', { name: /testdesk/i })).toBeInTheDocument();
  });
});
