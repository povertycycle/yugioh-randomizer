import { ButtonHTMLAttributes, createContext, HTMLAttributes, MouseEvent, useContext } from "react";
import { useBlur } from "../../hooks/useBlur";

const DropdownContext = createContext<Pick<ReturnType<typeof useBlur>, "focus" | "isFocused" | "unFocus">>({
  isFocused: false,
  focus: () => {},
  unFocus: () => {},
});

const DropdownComponent: React.FC<HTMLAttributes<HTMLDivElement>> = ({ className, children }) => {
  const { ref, focus, unFocus, isFocused } = useBlur();

  return (
    <DropdownContext.Provider value={{ isFocused, focus, unFocus }}>
      <div ref={ref} data-dark={true} className={`relative flex flex-col ${className}`}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

const Toggle: React.FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, children, ...restProps }) => {
  const { focus } = useContext(DropdownContext);

  return (
    <button {...restProps} className={`${className}`} onClick={focus}>
      {children}
    </button>
  );
};

const Menu: React.FC<HTMLAttributes<HTMLDivElement>> = ({ children, className, style, ...restProps }) => {
  const { isFocused } = useContext(DropdownContext);

  return (
    isFocused && (
      <div
        style={style}
        {...restProps}
        className={`absolute z-50 rounded-box w-full flex flex-col overflow-hidden ${className}`}
      >
        <div className="flex flex-col w-full relative z-1 py-2 bg-white border border-soft-shadow">{children}</div>
      </div>
    )
  );
};

const Item: React.FC<HTMLAttributes<HTMLDivElement>> = ({ className, children, onClick, ...restProps }) => {
  const { unFocus } = useContext(DropdownContext);

  return (
    <div
      onClick={(e: MouseEvent<HTMLDivElement>) => {
        unFocus(e);
        onClick?.(e);
      }}
      {...restProps}
      className={`hoverable px-base py-1 capitalize ${className}`}
    >
      {children}
    </div>
  );
};

export const Dropdown = Object.assign(DropdownComponent, {
  Toggle,
  Menu,
  Item,
});
