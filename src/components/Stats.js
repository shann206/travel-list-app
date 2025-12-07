export default function Stats({ items }) {
  const totalItem = items.length
  const packedNo = items.filter(item => item.packed).length
  const percent = packedNo === 0 ? 0 : (packedNo/totalItem) * 100 
  return (
    <footer className="stats">
      <em>{percent != 100 ? `You have ${totalItem} items in the list. You already packed Y (${percent.toFixed()}%).` : 'You got everything!'}</em>
    </footer>
  );
}