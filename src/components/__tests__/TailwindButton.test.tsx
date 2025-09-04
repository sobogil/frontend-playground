import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TailwindButton from '../TailwindButton';

describe('TailwindButton Component', () => {
  // 기본 렌더링 테스트
  it('renders with default props', () => {
    render(<TailwindButton>Click me</TailwindButton>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Click me');
  });

  // 클릭 이벤트 테스트
  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<TailwindButton onClick={handleClick}>Click me</TailwindButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // 비활성화 상태 테스트
  it('is disabled when disabled prop is true', () => {
    render(<TailwindButton disabled>Disabled button</TailwindButton>);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('disabled');
  });

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(
      <TailwindButton onClick={handleClick} disabled>
        Disabled button
      </TailwindButton>
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  // 로딩 상태 테스트
  it('shows loading spinner when loading prop is true', () => {
    render(<TailwindButton loading>Loading button</TailwindButton>);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent('Loading button');

    // 스피너 SVG가 있는지 확인
    const spinner = button.querySelector('svg');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('animate-spin');
  });

  it('does not call onClick when loading', () => {
    const handleClick = vi.fn();
    render(
      <TailwindButton onClick={handleClick} loading>
        Loading button
      </TailwindButton>
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  // variant 테스트
  it('applies primary variant by default', () => {
    render(<TailwindButton>Primary button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-blue-500',
      'to-blue-600'
    );
  });

  it('applies secondary variant', () => {
    render(
      <TailwindButton variant="secondary">Secondary button</TailwindButton>
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-gray-500',
      'to-gray-600'
    );
  });

  it('applies success variant', () => {
    render(<TailwindButton variant="success">Success button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-green-500',
      'to-green-600'
    );
  });

  it('applies warning variant', () => {
    render(<TailwindButton variant="warning">Warning button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-yellow-500',
      'to-yellow-600'
    );
  });

  it('applies danger variant', () => {
    render(<TailwindButton variant="danger">Danger button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-red-500',
      'to-red-600'
    );
  });

  it('applies info variant', () => {
    render(<TailwindButton variant="info">Info button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'bg-gradient-to-r',
      'from-cyan-500',
      'to-cyan-600'
    );
  });

  // outline 테스트
  it('applies outline styles when outline prop is true', () => {
    render(<TailwindButton outline>Outline button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('border-2', 'border-blue-500', 'text-blue-500');
  });

  it('applies outline variant with different colors', () => {
    render(
      <TailwindButton variant="success" outline>
        Success outline
      </TailwindButton>
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'border-2',
      'border-green-500',
      'text-green-500'
    );
  });

  // size 테스트
  it('applies medium size by default', () => {
    render(<TailwindButton>Medium button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('px-4', 'py-2.5', 'text-base');
  });

  it('applies extra small size', () => {
    render(<TailwindButton size="xs">XS button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('px-2.5', 'py-1.5', 'text-xs');
  });

  it('applies small size', () => {
    render(<TailwindButton size="sm">Small button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('px-3', 'py-2', 'text-sm');
  });

  it('applies large size', () => {
    render(<TailwindButton size="lg">Large button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('px-6', 'py-3', 'text-lg');
  });

  it('applies extra large size', () => {
    render(<TailwindButton size="xl">XL button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('px-8', 'py-4', 'text-xl');
  });

  // rounded 테스트
  it('applies medium rounded by default', () => {
    render(<TailwindButton>Medium rounded</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-md');
  });

  it('applies no rounded', () => {
    render(<TailwindButton rounded="none">No rounded</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-none');
  });

  it('applies small rounded', () => {
    render(<TailwindButton rounded="sm">Small rounded</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-sm');
  });

  it('applies large rounded', () => {
    render(<TailwindButton rounded="lg">Large rounded</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-lg');
  });

  it('applies full rounded', () => {
    render(<TailwindButton rounded="full">Full rounded</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-full');
  });

  // className prop 테스트
  it('applies custom className', () => {
    render(
      <TailwindButton className="custom-class">Custom button</TailwindButton>
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('combines custom className with default classes', () => {
    render(
      <TailwindButton className="animate-pulse" variant="primary">
        Animated button
      </TailwindButton>
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'animate-pulse',
      'bg-gradient-to-r',
      'from-blue-500'
    );
  });

  // children prop 테스트
  it('renders children correctly', () => {
    render(
      <TailwindButton>
        <span>Custom content</span>
      </TailwindButton>
    );

    expect(screen.getByText('Custom content')).toBeInTheDocument();
  });

  it('renders multiple children', () => {
    render(
      <TailwindButton>
        <span>Icon</span>
        <span>Text</span>
      </TailwindButton>
    );

    expect(screen.getByText('Icon')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  // 접근성 테스트
  it('has correct button role', () => {
    render(<TailwindButton>Accessible button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('is focusable when not disabled', () => {
    render(<TailwindButton>Focusable button</TailwindButton>);
    const button = screen.getByRole('button');
    button.focus();
    expect(button).toHaveFocus();
  });

  it('is not focusable when disabled', () => {
    render(<TailwindButton disabled>Disabled button</TailwindButton>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  // 복합 props 테스트
  it('applies multiple props correctly', () => {
    render(
      <TailwindButton
        variant="danger"
        size="lg"
        outline
        rounded="full"
        className="custom-class"
      >
        Complex button
      </TailwindButton>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveClass(
      'border-2',
      'border-red-500',
      'text-red-500',
      'px-6',
      'py-3',
      'text-lg',
      'rounded-full',
      'custom-class'
    );
  });

  // 스냅샷 테스트
  it('matches snapshot with default props', () => {
    const { container } = render(
      <TailwindButton>Snapshot test</TailwindButton>
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with all props', () => {
    const { container } = render(
      <TailwindButton
        variant="success"
        size="xl"
        outline
        rounded="full"
        loading
        className="test-class"
      >
        Full props test
      </TailwindButton>
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
