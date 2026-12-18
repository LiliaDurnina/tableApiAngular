// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DebounceFunction<T extends (...args: any[]) => void> = ((...args: Parameters<T>) => void) & { clearTimer: () => void };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mydebounce<T extends (...args: any[]) => void>(func: T, ms: number): DebounceFunction<T> {
  let timeout: ReturnType<typeof setTimeout>;
  const debounceFunction = (...args: Parameters<T>): void => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      func(...args);
    }, ms);
  };
  debounceFunction.clearTimer = () => {
    clearTimeout(timeout);
  };

  return debounceFunction;
}
