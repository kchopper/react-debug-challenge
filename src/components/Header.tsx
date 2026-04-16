import { SyncIndicator } from './SyncIndicator';

interface Props {
  totalTasks: number;
}

export function Header({ totalTasks }: Props) {
  return (
    <header className="header">
      <div className="header__left">
        <div className="header__logo">R</div>
        <div>
          <h1 className="header__title">Taskly</h1>
          <p className="header__subtitle">
            {totalTasks} task{totalTasks === 1 ? '' : 's'} across the board
          </p>
        </div>
      </div>
      <div className="header__right">
        <SyncIndicator />
      </div>
    </header>
  );
}
