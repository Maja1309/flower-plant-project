import { Trash2, Edit2, PlusCircle } from 'lucide-react'

export default function PlantItem({ plant, onDelete, onEdit, onAdd, isPersonal }) {
  const levelColors = {
    'Beginner': 'bg-green-100 text-green-800 border-green-200',
    'Intermediate': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Expert': 'bg-red-100 text-red-800 border-red-200',
  };

  const badgeClass = levelColors[plant.level] || 'bg-gray-100 text-gray-800';

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden border border-emerald-50 hover:shadow-lg transition-shadow relative group flex flex-col h-full">
      
      {plant.imageUrl && (
        <div className="h-48 w-full overflow-hidden border-b border-gray-100 bg-gray-50">
          <img 
            src={plant.imageUrl} 
            alt={plant.commonName} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{plant.commonName}</h3>
            <p className="text-sm text-gray-500 italic">{plant.scientificName}</p>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${badgeClass}`}>
            {plant.level}
          </span>
        </div>
        
        <div className="space-y-2 mt-4 text-sm text-gray-600">
          <p><strong>Light:</strong> {plant.light}</p>
          <p><strong>Watering:</strong> {plant.watering}</p>
          <p><strong>Soil:</strong> {plant.soil}</p>
        </div>
      </div>

      {isPersonal ? (
        <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-end gap-2 mt-auto">
          <button onClick={() => onEdit(plant)} className="flex items-center gap-1 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
            <Edit2 className="w-4 h-4" /> Edit
          </button>
          {}
          <button 
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete ${plant.commonName} from your collection?`)) {
                onDelete(plant.id);
              }
            }} 
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      ) : (
        <div className="bg-emerald-50 px-5 py-3 border-t border-emerald-100 flex justify-end gap-2 mt-auto">
          <button onClick={() => onAdd(plant)} className="flex items-center gap-1 px-3 py-1.5 text-sm text-emerald-700 hover:bg-emerald-200 rounded-md transition-colors font-medium">
            <PlusCircle className="w-4 h-4" /> Add to My Plants
          </button>
        </div>
      )}
    </article>
  );
}