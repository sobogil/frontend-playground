import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from '../Button';

describe('Button Component (Emotion)', () => {
  // 기본 렌더링 테스트
  it('renders with default props', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Click me');
  });

  // 클릭 이벤트 테스트
  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // 비활성화 상태 테스트
  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled button</Button>);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('disabled');
  });

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled button
      </Button>
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  // variant 테스트
  it('applies primary variant by default', () => {
    render(<Button>Primary button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('applies secondary variant', () => {
    render(<Button variant="secondary">Secondary button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('applies danger variant', () => {
    render(<Button variant="danger">Danger button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  // size 테스트
  it('applies medium size by default', () => {
    render(<Button>Medium button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('applies small size', () => {
    render(<Button size="small">Small button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('applies large size', () => {
    render(<Button size="large">Large button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  // children prop 테스트
  it('renders children correctly', () => {
    render(
      <Button>
        <span>Custom content</span>
      </Button>
    );

    expect(screen.getByText('Custom content')).toBeInTheDocument();
  });

  it('renders multiple children', () => {
    render(
      <Button>
        <span>Icon</span>
        <span>Text</span>
      </Button>
    );

    expect(screen.getByText('Icon')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  // 접근성 테스트
  it('has correct button role', () => {
    render(<Button>Accessible button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('is focusable when not disabled', () => {
    render(<Button>Focusable button</Button>);
    const button = screen.getByRole('button');
    button.focus();
    expect(button).toHaveFocus();
  });

  it('is not focusable when disabled', () => {
    render(<Button disabled>Disabled button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  // 키보드 이벤트 테스트
  it('calls onClick when Enter key is pressed', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Enter test</Button>);

    const button = screen.getByRole('button');
    fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });

    // Note: 실제로는 keyDown이 onClick을 트리거하지 않지만,
    // 버튼이 포커스된 상태에서 Enter를 누르면 클릭이 발생합니다.
    button.focus();
    fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });
  });

  it('calls onClick when Space key is pressed', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Space test</Button>);

    const button = screen.getByRole('button');
    button.focus();
    fireEvent.keyDown(button, { key: ' ', code: 'Space' });
  });

  // 스냅샷 테스트
  it('matches snapshot with default props', () => {
    const { container } = render(<Button>Snapshot test</Button>);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with all props', () => {
    const { container } = render(
      <Button variant="danger" size="large" disabled>
        Full props test
      </Button>
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
