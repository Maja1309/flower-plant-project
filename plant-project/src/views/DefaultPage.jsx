import PlantList from '../components/PlantList';

// 1. IMPORT YOUR LOCAL IMAGES HERE
import snakeImg from '../assets/snake-plant.jpg';
import spiderImg from '../assets/spider-plant.jpg';
import fiddleImg from '../assets/fiddle-leaf-fig.jpg';
import monsteraImg from '../assets/monstera.jpg';
import pothosImg from '../assets/pothos.jpg';
import zzPlantImg from '../assets/zz-plant.jpg';
import peaceLilyImg from '../assets/peace-lily.jpg';
import calatheaImg from '../assets/calathea.jpg';
import aloeImg from '../assets/aloe-vera.jpg';

const predefinedPlants = [
  { id: '1', commonName: 'Snake plant', scientificName: 'Sansevieria trifasciata', light: 'Low to bright indirect light', watering: 'Every 2-3 weeks', soil: 'Well-draining cactus or succulent mix', level: 'Beginner', imageUrl: snakeImg },
  { id: '2', commonName: 'Spider Plant', scientificName: 'Chlorophytum comosum', light: 'Bright, indirect sunlight', watering: 'Every 1-2 weeks', soil: 'Well-draining potting mix', level: 'Intermediate', imageUrl: spiderImg },
  { id: '3', commonName: 'Fiddle-Leaf Fig', scientificName: 'Ficus lyrata', light: 'Bright, indirect light (6+ hrs)', watering: 'When top 2-3 inches of soil are dry', soil: 'Well-draining, peat-based mix with perlite', level: 'Expert', imageUrl: fiddleImg },
  { id: '4', commonName: 'Monstera', scientificName: 'Monstera deliciosa', light: 'Bright indirect light', watering: 'Every 1-2 weeks', soil: 'Peat-based potting soil', level: 'Beginner', imageUrl: monsteraImg },
  { id: '5', commonName: 'Pothos', scientificName: 'Epipremnum aureum', light: 'Low to bright indirect light', watering: 'Every 1-2 weeks', soil: 'Well-draining potting mix', level: 'Beginner', imageUrl: pothosImg },
  { id: '6', commonName: 'ZZ Plant', scientificName: 'Zamioculcas zamiifolia', light: 'Low to bright indirect light', watering: 'Every 2-3 weeks', soil: 'Well-draining potting mix', level: 'Beginner', imageUrl: zzPlantImg },
  { id: '7', commonName: 'Peace Lily', scientificName: 'Spathiphyllum', light: 'Low to bright indirect light', watering: 'Keep soil consistently moist', soil: 'Rich, well-draining soil', level: 'Intermediate', imageUrl: peaceLilyImg },
  { id: '8', commonName: 'Calathea', scientificName: 'Goeppertia', light: 'Medium to bright indirect light', watering: 'Keep evenly moist, high humidity', soil: 'Peat-based potting mix', level: 'Expert', imageUrl: calatheaImg },
  { id: '9', commonName: 'Aloe Vera', scientificName: 'Aloe barbadensis miller', light: 'Bright, direct sunlight', watering: 'Every 2-3 weeks, let dry completely', soil: 'Cactus and succulent mix', level: 'Beginner', imageUrl: aloeImg }
];

export default function DefaultPage() {
  
  const handleAddToMyPlants = (plant) => {
    const saved = localStorage.getItem('flowerplant_myplants');
    const currentPlants = saved ? JSON.parse(saved) : [];
    
    const newPlant = { ...plant, id: crypto.randomUUID() };
    
    localStorage.setItem('flowerplant_myplants', JSON.stringify([...currentPlants, newPlant]));
    
    window.alert(`Awesome! ${plant.commonName} has been saved to your 'My Plants' collection! 🌱`);
  };

  return (
    <div>
      <section className="bg-emerald-50 py-12 px-4 mb-10 rounded-2xl relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-emerald-900 mb-4">Welcome to Flower Plant</h2>
          <p className="text-lg text-emerald-700 mb-6">Your ultimate guide to indoor and outdoor gardening. Whether you're a seasoned expert or just bought your first succulent, we have the resources to help your plants thrive.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-left">
            <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-bold text-emerald-800">Learn Basics</h4><p className="text-sm text-gray-600">Understand light, water, and soil fundamentals.</p></div>
            <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-bold text-emerald-800">Explore Guides</h4><p className="text-sm text-gray-600">Browse our expert-curated care instructions.</p></div>
            <div className="bg-white p-4 rounded-lg shadow-sm"><h4 className="font-bold text-emerald-800">Track Growth</h4><p className="text-sm text-gray-600">Save and manage your personal plant collection.</p></div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Featured Plant Care Guides</h2>
        
        {}
        <PlantList plants={predefinedPlants} isPersonal={false} onAdd={handleAddToMyPlants} />
        
        {}
        <div className="mt-12 text-center p-8 bg-emerald-50 rounded-xl border border-dashed border-emerald-200">
          <p className="text-lg text-emerald-800 font-medium italic">
            "More leafy friends are currently photosynthesizing in our database! 🌱 Come back soon before they completely overgrow the servers..."
          </p>
        </div>

      </section>
    </div>
  );
}
