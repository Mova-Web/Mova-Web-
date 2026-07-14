const Spinner = ({ full = false }) => (
  <div className={`flex items-center justify-center ${full ? 'min-h-[50vh]' : 'py-10'}`}>
    <div className="w-8 h-8 border-2 border-hairline border-t-ink rounded-full animate-spin" />
  </div>
);

export default Spinner;
