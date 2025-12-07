import { useState  } from "react";

 export default function Form({ items, setItems, handleAddItems }) {
  const [description, setDescription] = useState('')
  const [quantity, setQuantity] = useState(1)

  function handleSubmit(e) {
    e.preventDefault()
    const newItem = {
      id: new Date(),
      description: description,
      quantity: quantity,
      packed: false,
    }

    handleAddItems(newItem);

    setDescription('')
    setQuantity(1)
  }
  function handleInput(e) {
    setDescription(e.target.value)
  }

  function handleSelect(e) {
    setQuantity(e.target.value)
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <input placeholder="item..." value={description} onChange={handleInput} />
      <select value={quantity} onChange={handleSelect}>
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>
      <button type="submit">add</button>
    </form>
  );
}
