import { useRef, useEffect } from 'react';

export default function InputFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>useRef 실습</h1>
      <input ref={inputRef} placeholder="자동 포커스 입력창" />
    </div>
  );
}