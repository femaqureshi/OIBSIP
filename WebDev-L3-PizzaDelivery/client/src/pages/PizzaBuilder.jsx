import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BASES = ['Thin Crust', 'Hand Tossed', 'Cheese Burst', 'Whole Wheat', 'Stuffed Crust'];
const SAUCES = ['Tomato', 'BBQ', 'Pesto', 'White Garlic', 'Peri Peri'];
const CHEESES = ['Mozzarella', 'Cheddar', 'Parmesan', 'Vegan Cheese'];
const VEGGIES = ['Onion', 'Capsicum', 'Mushroom', 'Corn', 'Olives', 'Jalapeno', 'Tomato'];

export default function PizzaBuilder({ addToCart }) {
  const [step, setStep] = useState(1);
  const [build, setBuild] = useState({ base: '', sauce: '', cheese: '', vegetables: [] });
  const nav = useNavigate();

  const toggleVeg = (v) => {
    setBuild(prev => ({
      ...prev,
      vegetables: prev.vegetables.includes(v) ? prev.vegetables.filter(x => x !== v) : [...prev.vegetables, v]
    }));
  };

  const price = 699 + build.vegetables.length * 50;

  const finish = () => {
    addToCart({ _id: 'custom-' + Date.now(), name: `Custom Pizza (${build.base})`, price, quantity: 1 });
    nav('/cart');
  };

  const steps = [
    { title: 'Choose Base', options: BASES, key: 'base', multi: false },
    { title: 'Choose Sauce', options: SAUCES, key: 'sauce', multi: false },
    { title: 'Choose Cheese', options: CHEESES, key: 'cheese', multi: false },
    { title: 'Choose Vegetables', options: VEGGIES, key: 'vegetables', multi: true },
  ];
  const current = steps[step - 1];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between mb-6">
        {steps.map((s, i) => (
          <div key={i} className={`flex-1 h-2 mx-1 rounded-full ${i + 1 <= step ? 'bg-red-600' : 'bg-gray-200'}`} />
        ))}
      </div>
      <h2 className="text-2xl font-bold mb-1">Step {step}: {current.title}</h2>
      <p className="text-gray-500 mb-6">{current.multi ? 'Select as many as you like' : 'Pick one'}</p>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {current.options.map(opt => {
          const selected = current.multi ? build.vegetables.includes(opt) : build[current.key] === opt;
          return (
            <button
              key={opt}
              onClick={() => current.multi ? toggleVeg(opt) : setBuild({ ...build, [current.key]: opt })}
              className={`border-2 rounded-xl p-4 font-medium transition ${
                selected ? 'border-red-600 bg-red-50 text-red-700' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between items-center">
        <button disabled={step === 1} onClick={() => setStep(s => s - 1)}
          className="px-5 py-2 rounded-lg border disabled:opacity-30">Back</button>
        <span className="font-bold text-lg">Rs. {price}</span>
        {step < 4 ? (
          <button onClick={() => setStep(s => s + 1)}
            disabled={!current.multi && !build[current.key]}
            className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-40">Next</button>
        ) : (
          <button onClick={finish} className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold">
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}