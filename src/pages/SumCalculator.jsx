import { useMemo, useState } from 'react';

export default function SumCalculator() {
  const [number, setNumber] = useState(0);
  const [theme, setTheme] = useState(false);

  const slowFunction = (num) => {
    console.log('💭 계산 중...');
    for (let i = 0; i < 1_000_000_000; i++) {
      num+=1;
    } // 일부러 느리게
    return num * 2;
  };

  const doubleNumber = useMemo(() => slowFunction(number), [number]);
  const themeStyle = {
    backgroundColor: theme ? '#333' : '#fff',
    color: theme ? '#fff' : '#000',
    padding: '10px',
    transition: '0.3s',
  };

  return (
    <div style={themeStyle}>
      <h1>useMemo 실습</h1>
      <input type="number" value={number} onChange={(e) => setNumber(Number(e.target.value))} />
      <p>결과: {doubleNumber}</p>
      <button onClick={() => setTheme(!theme)}>테마 변경</button>
    </div>
  );
}