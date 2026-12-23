
import { useState, memo } from 'react';

const Child = memo(function Child() {

   console.log('Child component rendered');

   return (
      <>
         <br />
         Hello Child
      </>
   );
});

function Parent() {

   const [count, setCount] = useState(0);

   console.log('Parent component rendered');

   return (
      <>
         <h2>Count: {count}</h2>

         <button onClick={() => setCount(count + 1)}>
            Parent Button Click
         </button>

         <Child />
      </>
   );
}

export default Parent;
