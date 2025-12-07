function Item({ item, handleDeleteItem, handleUpdateItem }) {
  return (
    <div className={item.packed ? "cancel" : ""}>
      <input type="checkbox" checked={item.packed} onChange={() => handleUpdateItem(item.id)}/>
      <p>{item.description} ({item.quantity})</p>
      <button onClick={() => handleDeleteItem(item.id)}>Delete</button> 

    </div>
  )
}

export default function PackingList({ items, handleDeleteItem, handleUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item key={item.id} item={item} handleDeleteItem={handleDeleteItem} handleUpdateItem={handleUpdateItem}/>
        ))}
      </ul>
  </div>
  );
}