function ScoreBoard({ score }: { score: number }) {
  return (
    <div
      className="absolute top-4 left-4 text-white text-lg font-bold
                      bg-black/50 px-3 py-1 rounded pointer-events-auto"
    >
      Score: {score}
    </div>
  );
}

export default ScoreBoard;
