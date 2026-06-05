
interface PauseMenuProps {
  onResume: () => void
}

function PauseMenu({ onResume }: PauseMenuProps) {
    
  return (
    <div className="bg-white p-4 rounded shadow-lg">
      <h2 className="text-xl font-bold mb-4">Game Paused</h2>
      <button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={onResume}>
        Resume
      </button>
    </div>
  );
}

export default PauseMenu;
