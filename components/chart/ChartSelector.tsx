type Props = {
  value: {
    type: 'line' | 'bar' | 'pie';
    dataset: string;
  };
  onChange: (val: Props['value']) => void;
};

export default function ChartSelector({ value, onChange }: Props) {
  return (
    <div className='selector'>
      <select
        value={value.type}
        onChange={(e) => onChange({ ...value, type: e.target.value as any })}
      >
        <option value='line'>Line</option>
        <option value='bar'>Bar</option>
        <option value='pie'>Pie</option>
      </select>

      <select
        value={value.dataset}
        onChange={(e) => onChange({ ...value, dataset: e.target.value })}
      >
        <option value='sales'>Sales</option>
        <option value='traffic'>Traffic</option>
        <option value='users'>Users</option>
      </select>
    </div>
  );
}
