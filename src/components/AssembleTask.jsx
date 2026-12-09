import { useState, useRef } from 'react';
import Button from './Button';
import './AssembleTask.css';
import tableBg from '../assets/table.jpg';

export default function AssembleTask({ level, onCheck, onShowInstruction, onSuccess }) {
  const [slots, setSlots] = useState([]);
  const [checked, setChecked] = useState(null);

  const [draggingId, setDraggingId] = useState(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [dragSize, setDragSize] = useState({ width: 0, height: 0 });
  const dragOffset = useRef({ x: 0, y: 0 });

  const poolBlocks = level.blocks.filter((b) => !slots.includes(b.id));

  function handlePointerDown(e, blockId) {
    e.preventDefault();
    
    if (checked) {
      setChecked(null);
    }

    setDraggingId(blockId);
    const rect = e.currentTarget.getBoundingClientRect();

    dragOffset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    setDragSize({ width: rect.width, height: rect.height });
    setDragPos({ x: e.clientX, y: e.clientY });
  }

  function handlePointerMove(e) {
    if (!draggingId) return;
    e.preventDefault();
    setDragPos({ x: e.clientX, y: e.clientY });
  }

    function handlePointerUp(e) {
    if (!draggingId) return;

    const dropTarget = document.elementFromPoint(e.clientX, e.clientY);
    const poolElement = dropTarget?.closest('.task-pool');
    const slotContainer = dropTarget?.closest('.task-slot-container');

    if (poolElement) {
      if (slots.includes(draggingId)) {
        removeAt(slots.indexOf(draggingId));
      }
    } else if (slotContainer) {
      const allSlots = Array.from(document.querySelectorAll('.task-slot')).filter(
        (el) => el.getAttribute('data-slot-id') !== draggingId
      );
      
      let targetIndex = allSlots.length;

      for (let i = 0; i < allSlots.length; i++) {
        const rect = allSlots[i].getBoundingClientRect();
        if (e.clientY < rect.top + rect.height / 2) {
          targetIndex = i;
          break;
        }
      }

      const existingIndex = slots.indexOf(draggingId);
      if (existingIndex !== -1 && existingIndex < targetIndex) {
         targetIndex++;
      }

      setSlots((prev) => {
        const next = [...prev];
        const dragIndex = next.indexOf(draggingId);

        if (dragIndex !== -1) {
          next.splice(dragIndex, 1);
        }

        let newIndex = targetIndex;
        if (dragIndex !== -1 && dragIndex < targetIndex) {
          newIndex--;
        }

        next.splice(newIndex, 0, draggingId);
        return next;
      });
    }

    setDraggingId(null);
  }

  function removeAt(index) {
    setSlots((prev) => prev.filter((_, i) => i !== index));
  }

  function check() {
    let correct = 0;
    level.correctOrder.forEach((id, i) => {
      if (slots[i] === id) correct++;
    });
    const total = level.correctOrder.length;
    const ok = correct === total && slots.length === total;

    setChecked({ correct, total, ok });

    if (ok) {
      onSuccess({ correct, total, ok });
    }
  }

  const blockById = (id) => level.blocks.find((b) => b.id === id);

  return (
    <div
      className="task-container"
      style={{ backgroundImage: `url(${tableBg})` }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="task-layout">
        <div className="task-pool">
          {poolBlocks.map((b) => (
            <div
              key={b.id}
              className={`task-card card-${b.id} ${draggingId === b.id ? 'is-dragging' : ''}`}
              onPointerDown={(e) => handlePointerDown(e, b.id)}
            >
              {b.img
                ? <img src={b.img} alt="part" draggable="false" className="no-pointer" />
                : <span className="task-card-text no-pointer">{b.label}</span>}
            </div>
          ))}
        </div>

        <div className={`task-slot-container ${draggingId ? 'is-dragging-active' : ''}`}>
          {slots.length === 0 && <p className="task-slot-empty">Перенесите сюда части приказа</p>}
          {slots.map((id, i) => {
            const b = blockById(id);
            const isCorrect = checked && level.correctOrder[i] === id;
            const isWrong = checked && level.correctOrder[i] !== id;

            let slotClass = "task-slot";
            if (isCorrect) slotClass += " correct";
            if (isWrong) slotClass += " wrong";

            return (
              <div
                key={`${id}-${i}`}
                className={`${slotClass} slot-${id}`}
                data-slot-id={id}
                onClick={() => !draggingId && removeAt(i)}
              >
                <div
                  className={`task-slot-inner ${draggingId === id ? 'is-dragging' : ''}`}
                  onPointerDown={(e) => handlePointerDown(e, id)}
                >
                  {b?.img
                    ? <img src={b.img} alt="part" draggable="false" className="no-pointer" />
                    : <span className="task-slot-text no-pointer">{b?.label}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="task-footer">
        <Button onClick={onShowInstruction} variant="neon">
          ?
        </Button>
        <Button
          onClick={check}
          disabled={!!checked || slots.length !== level.correctOrder.length}
          variant="neon"
        >
          Проверить
        </Button>
      </div>

      {draggingId && (
        <div
          className="dragging-card"
          style={{
            left: dragPos.x - dragOffset.current.x,
            top: dragPos.y - dragOffset.current.y,
            width: dragSize.width,
            height: dragSize.height
          }}
        >
          {blockById(draggingId)?.img
            ? <img src={blockById(draggingId).img} alt="part" draggable="false" className="no-pointer" />
            : <span className="no-pointer">{blockById(draggingId)?.label}</span>}
        </div>
      )}
    </div>
  );
}