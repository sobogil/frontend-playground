import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Button from './components/Button';
import TailwindButton from './components/TailwindButton';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '16px',
            flexWrap: 'wrap',
          }}
        >
          <Button onClick={() => setCount(count => count + 1)}>
            Count is {count}
          </Button>
          <Button variant="secondary" onClick={() => setCount(0)}>
            Reset
          </Button>
          <Button variant="danger" onClick={() => setCount(count => count - 1)}>
            Decrease
          </Button>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>

        {/* Tailwind 버튼 섹션 */}
        <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
            Tailwind CSS 버튼들
          </h2>

          {/* 기본 버튼들 */}
          <div className="flex flex-wrap gap-4 mb-6">
            <TailwindButton variant="primary">Primary</TailwindButton>
            <TailwindButton variant="secondary">Secondary</TailwindButton>
            <TailwindButton variant="success">Success</TailwindButton>
            <TailwindButton variant="warning">Warning</TailwindButton>
            <TailwindButton variant="danger">Danger</TailwindButton>
            <TailwindButton variant="info">Info</TailwindButton>
          </div>

          {/* 아웃라인 버튼들 */}
          <div className="flex flex-wrap gap-4 mb-6">
            <TailwindButton variant="primary" outline>
              Primary Outline
            </TailwindButton>
            <TailwindButton variant="secondary" outline>
              Secondary Outline
            </TailwindButton>
            <TailwindButton variant="success" outline>
              Success Outline
            </TailwindButton>
            <TailwindButton variant="warning" outline>
              Warning Outline
            </TailwindButton>
            <TailwindButton variant="danger" outline>
              Danger Outline
            </TailwindButton>
            <TailwindButton variant="info" outline>
              Info Outline
            </TailwindButton>
          </div>

          {/* 크기별 버튼들 */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <TailwindButton size="xs">Extra Small</TailwindButton>
            <TailwindButton size="sm">Small</TailwindButton>
            <TailwindButton size="md">Medium</TailwindButton>
            <TailwindButton size="lg">Large</TailwindButton>
            <TailwindButton size="xl">Extra Large</TailwindButton>
          </div>

          {/* 둥근 모서리 버튼들 */}
          <div className="flex flex-wrap gap-4 mb-6">
            <TailwindButton rounded="none">No Rounded</TailwindButton>
            <TailwindButton rounded="sm">Small Rounded</TailwindButton>
            <TailwindButton rounded="md">Medium Rounded</TailwindButton>
            <TailwindButton rounded="lg">Large Rounded</TailwindButton>
            <TailwindButton rounded="full">Full Rounded</TailwindButton>
          </div>

          {/* 특수 상태 버튼들 */}
          <div className="flex flex-wrap gap-4 mb-6">
            <TailwindButton loading>Loading...</TailwindButton>
            <TailwindButton disabled>Disabled</TailwindButton>
            <TailwindButton className="animate-pulse">
              Pulse Effect
            </TailwindButton>
            <TailwindButton className="hover:animate-bounce">
              Bounce on Hover
            </TailwindButton>
          </div>
        </div>

        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
