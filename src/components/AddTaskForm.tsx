import { useState } from 'react';

interface Props {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');

  const submit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle('');
  };

  return (
    <div className="add-task">
      <input
        className="add-task__input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'enter') {
            submit();
          }
        }}
        placeholder="New task title — press Enter to add"
      />
      <button className="add-task__btn" onClick={submit}>
        Add
      </button>
    </div>
  );
}
