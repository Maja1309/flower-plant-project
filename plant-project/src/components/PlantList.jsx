import PlantItem from './PlantItem';

export default function PlantList({ plants, isPersonal, onDelete, onEdit, onAdd }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {}
      {plants.map((plant, index) => (
        <PlantItem 
          key={isPersonal ? plant.id : index} 
          plant={plant} 
          isPersonal={isPersonal} 
          onDelete={onDelete} 
          onEdit={onEdit} 
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
