const EmptyState = ({ title, description, action }) => (
  <div className="text-center py-20">
    <h3 className="font-display text-2xl">{title}</h3>
    {description && <p className="text-stone mt-2 max-w-md mx-auto">{description}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default EmptyState;
