const MaterialSpinnerLoader = () => {
  return (
    <div className="relative h-16 w-16">
      {/* Outer spinner */}
      <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>

      {/* Inner spinner (opposite direction) */}
      <div className="absolute inset-2 rounded-full border-4 border-primary/40 border-b-primary animate-[spin_0.8s_linear_infinite_reverse]"></div>

      {/* Core dot */}
      <div className="absolute inset-[38%] rounded-full bg-primary animate-pulse"></div>
    </div>
  );
};

export default MaterialSpinnerLoader;
