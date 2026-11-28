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
    <div ref={ref} className={`${styles.toast} ${styles.container}`}>
      <div data-color={data.type} className={styles.wrapper}>
        <span>{data.message}</span>
        <button onClick={remove}>
          <i className="ri-close-line" />
        </button>
      </div>
    </div>,
    document.body
  );
};

export default useToast;
