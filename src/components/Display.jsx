export default function Display({ value }) {
  return (
    <div className="text-right text-white text-4xl sm:text-5xl lg:text-6xl p-6 bg-black rounded-t-2xl overflow-x-auto">
      {value}
    </div>
  );
}
