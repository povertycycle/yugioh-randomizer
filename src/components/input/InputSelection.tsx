import React, { HTMLAttributes, useContext, useState } from "react";

type Option<T> = {
  title: React.ReactNode;
  value: T;
};

interface InputSelectionProps<T> {
  options: Option<T>[];
  active: T | null | undefined;
  setActive: (active: T) => void;
  size?: number;
}

export function InputSelection<T>(props: InputSelectionProps<T> & HTMLAttributes<HTMLDivElement>) {
  const { options, style, className, size = 32, active, setActive, ...restProps } = props;
  const { activeIndex, activeTitle } = getActiveData<T | null>(options, active);

  return (
    <div
      style={style}
      {...restProps}
      className={`flex p-touch color-primary-container h-editor relative overflow-hidden ${className}`}
    >
      <div className="flex relative h-full">
        {options.map(({ title, value }, i) => (
          <button
            key={i}
            className={`h-full aspect-square cursor-pointer shrink-0 flex items-center justify-center`}
            onClick={() => setActive(value)}
          >
            {title}
          </button>
        ))}
        <div
          className={`absolute color-primary h-full aspect-square top-0 flex items-center justify-center`}
          style={{
            left: `${(activeIndex / options.length) * 100}%`,
          }}
        >
          {activeTitle}
        </div>
      </div>
    </div>
  );
}

function getActiveData<T>(options: Option<T>[], active: T | null | undefined) {
  let activeIndex = -2,
    activeTitle = null;

  for (let i = 0; i < options.length; i++) {
    if (options[i].value === active) {
      activeTitle = options[i].title;
      activeIndex = i;
      break;
    }
  }

  return { activeIndex, activeTitle };
}
