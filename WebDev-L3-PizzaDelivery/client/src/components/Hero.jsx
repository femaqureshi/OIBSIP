export default function Hero() {
  return (
    <div className="relative h-72 flex items-center justify-center text-center text-white overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=80"
        alt="Pizza"
        className="absolute inset-0 w-full h-full object-cover brightness-50"
      />
      <div className="relative z-10 px-4">
<h1 className="text-4xl md:text-5xl font-extrabold mb-2 drop-shadow-lg">
  FeemaFoods — Hot, Fresh, Delivered Fast
</h1>
        <p className="text-lg text-orange-100">Build your dream pizza in seconds</p>
      </div>
    </div>
  );
}