import { RefObject, useLayoutEffect, useState } from 'react';

export const useIsOverflow = <T extends HTMLElement>(ref?: RefObject<T | null>): { isOverflow: boolean } => {
  const [isOverflow, setIsOverflow] = useState(false);

  useLayoutEffect(() => {
    const { current } = ref || {};

    const trigger = () => {
      const hasOverflow = current && current?.scrollHeight > current.clientHeight;

      setIsOverflow(!!hasOverflow);
    };

    if (!current) return;

    trigger();

    if (!('ResizeObserver' in window)) return;

    const resizeObserver = new ResizeObserver(trigger);
    resizeObserver.observe(current);

    return () => resizeObserver.disconnect();
  }, [ref]);

  return { isOverflow };
};
