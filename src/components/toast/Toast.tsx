import { useEffect, useRef, useState } from "react";
import styles from "./toast.module.css";
import { createPortal } from "react-dom";

type ToastType = "normal" | "error" | "info";
interface ToastData {
  message: string;
  type?: ToastType;
}

const useToast = (duration?: number) => {
  const [content, setContent] = useState<ToastData | null>(null);

  const toast = ({ message, type = "normal" }: ToastData) =>
    setContent({
      message,
      type,
    });

  const remove = () => setContent(null);

  return {
    toast,
    Toast: !!content && <Toast data={content} duration={duration} remove={remove} />,
  };
};

interface ToastProps {
  data: ToastData;
  duration?: number;
  remove: () => void;
}

const Toast: React.FC<ToastProps> = ({ data, duration = 5000, remove }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let followUpId: NodeJS.Timeout;

    const timeoutId = setTimeout(() => {
      if (ref.current) ref.current.style.transform = "translateY(-150%)";
      followUpId = setTimeout(() => remove(), 300);
    }, duration);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(followUpId);
    };
  }, [duration, remove]);

  return createPortal(
    <div
      ref={ref}
      className={`${styles.toast} translate-y-4 -translate-x-1/2 transition-transform fixed top-0 left-1/2 z-1000`}
    >
      <div
        data-color={data.type}
        className='data-[color="normal"]:green-scheme bg-white shadow-lg p-0 h-10 flex items-center card'
      >
        <span className="pl-base pt-0.5">{data.message}</span>
        <button onClick={remove} className="h-full aspect-square flex items-center justify-center">
          <i className="ri-close-line" />
        </button>
      </div>
    </div>,
    document.body
  );
};

export default useToast;
