interface WrapperProps {
  title: string;
  children: React.ReactNode;
}

export const Wrapper = ({ title, children }: WrapperProps) => {
  return (
    <div className="flex gap-base h-editor items-center shrink-0">
      <span className="w-label shrink-0">{title}</span>
      {children}
    </div>
  );
};
