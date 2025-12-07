import { useState } from "react";
import Logo from "./Logo"
import Form from "./Form"
import PackingList from "./PackingList";
import Stats from "./Stats";

function App() {
  const [items, setItems] = useState([])

  function handleAddItems(item) {
    setItems((prev) => [...prev, item])
  }

  function handleDeleteItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function handleUpdateItem(id) {
    setItems((prev) => prev.map((item) => (
      item.id === id ? {...item, packed: !item.packed} : item
    )))
  }
  return (
    <div className="app">
      <Logo />
      <Form items={items} setItems={setItems} handleAddItems={handleAddItems}/>
      <PackingList items={items} handleDeleteItem={handleDeleteItem} handleUpdateItem={handleUpdateItem}/>
      <Stats items={items} />
    </div>
  );
}

export default App;