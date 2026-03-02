import React, { useState, useEffect } from 'react';
import { Plus, Leaf, Trash2 } from 'lucide-react';
import PlantList from '../components/PlantList';
import CreatePlant from '../components/CreatePlant';

export default function MyPlants() {
  const [myPlants, setMyPlants] = useState(() => {
    const saved = localStorage.getItem('flowerplant_myplants');
    return saved ? JSON.parse(saved) : [];
  });

  const [filterQuery, setFilterQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [plantToDelete, setPlantToDelete] = useState(null);
  
  const initialFormState = { commonName: '', scientificName: '', light: '', watering: '', soil: '', level: 'Beginner' };
  const [formData, setFormData] = useState(initialFormState);

  // MISTAKE KEPT: Forgot dependency array
  useEffect(() => {
    localStorage.setItem('flowerplant_myplants', JSON.stringify(myPlants));
  });

  const handleInputChange = (e) => {
    console.log("typing...");
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setMyPlants(myPlants.map(p => p.id === editingId ? { ...formData, id: editingId } : p));
    } else {
      const newPlant = { ...formData, id: crypto.randomUUID() }; 
      setMyPlants([...myPlants, newPlant]);
    }
    closeForm();
  };

  const handleDelete = (id) => setPlantToDelete(id);

  const executeDelete = () => {
    // MISTAKE KEPT: using != instead of !==
    setMyPlants(myPlants.filter(plant => plant.id != plantToDelete));
    setPlantToDelete(null); 
  };

  const cancelDelete = () => setPlantToDelete(null);

  const handleEdit = (plant) => {
    setFormData(plant);
    setEditingId(plant.id);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setFormData(initialFormState);
    setEditingId(null);
  };

  const filteredPlants = myPlants.filter(plant => 
    plant.commonName.toLowerCase().includes(filterQuery.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-emerald-900">My Plant Collection</h2>
          <p className="text-gray-600">Manage your personal plant care guides.</p>
        </div>
        <button onClick={() => setIsFormOpen(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors">
          <Plus className="w-5 h-5" /> Add New Plant
        </button>
      </div>

      <div className="mb-8">
        <input type="search" placeholder="Filter your plants by name..." value={filterQuery} onChange={(e) => setFilterQuery(e.target.value)} className="w-full md:w-1/2 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent shadow-sm" />
      </div>

      {isFormOpen && (
        <CreatePlant 
          formData={formData} 
          handleInputChange={handleInputChange} 
          handleSubmit={handleSubmit} 
          closeForm={closeForm} 
          editingId={editingId} 
        />
      )}

      {plantToDelete && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 text-center">
            <Trash2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Plant Guide?</h3>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this guide? This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button onClick={cancelDelete} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md font-medium">Canel</button>
              <button onClick={executeDelete} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium">Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {filteredPlants.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <Leaf className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900">No plants found</h3>
          <p className="text-gray-500 mt-1">{filterQuery ? "No plants match your search criteria." : "You haven't added any plant guides yet."}</p>
        </div>
      ) : (
        <PlantList plants={filteredPlants} isPersonal={true} onDelete={handleDelete} onEdit={handleEdit} />
      )}
    </div>
  );
}