export default function Button({ label, onClick, type }) {
  let baseStyle =
    "flex items-center justify-center text-xl sm:text-2xl font-medium rounded-full transition h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20";

  let styles = {
    number: "bg-[#333333] text-white active:bg-[#4d4d4d]",
    function: "bg-[#a5a5a5] text-black active:bg-[#bfbfbf]",
    operator: "bg-[#ff9f0a] text-white active:bg-[#e68900]",
    zero: "bg-[#333333] text-white col-span-2 h-14 sm:h-16 lg:h-20 justify-start px-6 active:bg-[#4d4d4d]",
  };

  return (
    <button
      className={`${baseStyle} ${styles[type]}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
