import ItemList from "@components/Lists/ItemList";

const List = ({ items, onDelete, showDelete = true }) => {
  return (
    <div className="w-full">
      {/* Item hasn't an id it will use the index para no petar */}
      {items.map((item, index) => (
        <div key={item.id || index}>
          {/* Item render */}
          <ItemList
            name={item.name}
            date={item.date}
            onDelete={() => onDelete(item.id || index)}
            showDelete={showDelete}
          />
          {/* Separation Bar */}
          {index < items.length - 1 && (
            <div className="border-b border-(--color-text-secondary) opacity-20" />
          )}
        </div>
      ))}
    </div>
  );
};

export default List;
