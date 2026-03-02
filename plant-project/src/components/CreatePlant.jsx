import { X } from 'lucide-react'

export default function CreatePlant({ formData, handleInputChange, handleSubmit, closeForm, editingId }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white">
          <h3 className="text-xl font-bold text-gray-800">{editingId ? 'Edit Plant Guide' : 'Add New Plant Guide'}</h3>
          <button onClick={closeForm} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            {}
            <label className="block text-sm font-medium text-gray-700 mb-1">Comon Name *</label>
            <input required type="text" name="commonName" value={formData.commonName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Monstera" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Scientific Name</label>
            <input type="text" name="scientificName" value={formData.scientificName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Monstera deliciosa" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Light Requirements</label>
            <input type="text" name="light" value={formData.light} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Bright indirect light" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Watering Schedule</label>
            <input type="text" name="watering" value={formData.watering} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Once a week" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
            <input type="text" name="soil" value={formData.soil} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Well-draining peat mix" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty Level</label>
            <select name="level" value={formData.level} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-500 outline-none">
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={closeForm} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md">
              {editingId ? 'Save Changes' : 'Add Plant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}