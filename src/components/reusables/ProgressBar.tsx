const ProgressBar = ({ progress }: { progress: number }) => {
  return (
    <div className="w-full h-3 bg-dark-100 rounded-full overflow-hidden border border-white/5 p-[2px]">
      <div
        className="h-full bg-jackpot-gold rounded-full transition-all duration-1000"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;
