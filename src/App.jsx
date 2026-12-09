import { useState } from 'react';
import { levels } from './data/levels';
import AssembleTask from './components/AssembleTask';
import Modal from './components/Modal';
import Button from './components/Button';
import exampleImg from './assets/clue.png';

export default function App() {
  const level = levels[0];
  const [screen, setScreen] = useState('task'); 
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const showGame = screen === 'task' || screen === 'help';
  return (
    <>
      {showGame && (
        <AssembleTask 
          key={attempt} 
          level={level} 
          onSuccess={(r) => setResult(r)} 
          onShowInstruction={() => setScreen('help')}
        />
      )}

      {screen === 'help' && (
        <Modal 
          title="Подсказка" 
          image={exampleImg} 
          onClose={() => setScreen('task')}
        />
      )}

      {result && result.ok && (
        <Modal 
          title="Готово!" 
          onClose={() => window.location.reload()}
          actions={<Button onClick={() => window.location.reload()}>Заново</Button>}
        >
          <p>Документ собран верно</p>
        </Modal>
      )}
    </>
  );
}