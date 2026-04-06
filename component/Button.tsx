"use client";
export default function ButtonComponent() {
  function handler() {
    console.log("hei there");
  }

  return (
    <div>
      <button
        onClick={handler}
        type="button"
        className="mt-8 w-full text-white bg-gray-800 focus:ring-4 focus:ring-grey-300 font-medium rounded-lg text-sm px-5 py-2.5 me-3 mb-2"
      >
        Sign in
      </button>
      ;
    </div>
  );
}
