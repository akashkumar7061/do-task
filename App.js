// 1.




// import React, { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="p-4 text-center">
//       <h2 className="text-xl font-bold mb-4">Counter: {count}</h2>
//       <button
//         onClick={() => setCount(count + 1)}
//         className="px-4 py-2 bg-green-500 text-white rounded-lg mr-2"
//       >
//         Increment
//       </button>
//       <button
//         onClick={() => setCount(count - 1)}
//         className="px-4 py-2 bg-red-500 text-white rounded-lg"
//       >
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default Counter;








// 2.






// import React, { useState } from "react";

// function UserForm() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">User Form</h2>

//       <input
//         type="text"
//         placeholder="Enter Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         className="border p-2 rounded mb-2 w-full"
//       />

//       <input
//         type="email"
//         placeholder="Enter Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         className="border p-2 rounded mb-2 w-full"
//       />

//       <div className="mt-4">
//         <p><strong>Name:</strong> {name}</p>
//         <p><strong>Email:</strong> {email}</p>
//       </div>
//     </div>
//   );
// }

// export default UserForm;







// 3.






import React, { useState } from "react";

// Child Component
function Child({ onInputChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => onInputChange(e.target.value)}
        className="border p-2 rounded"
      />
    </div>
  );
}

// Parent Component
function Parent() {
  const [childValue, setChildValue] = useState("");

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Parent & Child Example</h2>
      <Child onInputChange={setChildValue} />
      <p className="mt-4"><strong>Value from Child:</strong> {childValue}</p>
    </div>
  );
}

export default Parent;
