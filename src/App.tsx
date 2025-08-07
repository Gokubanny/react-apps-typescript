// Example Usage of Converted TypeScript Components
// 
// This file demonstrates how to use the converted components
// and shows the benefits of TypeScript type checking

import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

// Example App component showing proper usage
const App: React.FC = () => {
  return (
    <div className="App">
      <h1>TypeScript React Components Demo</h1>
      
      {/* Greeting Component Usage */}
      <section>
        <h2>Functional Component (Greeting)</h2>
        {/* ✅ Correct usage - TypeScript validates the 'name' prop is a string */}
        <Greeting name="John" />
        <Greeting name="TypeScript Developer" />
        
        {/* ❌ This would cause a TypeScript error:
        <Greeting name={123} />  // Error: Type 'number' is not assignable to type 'string'
        <Greeting />             // Error: Property 'name' is missing
        */}
      </section>

      {/* Counter Component Usage */}
      <section>
        <h2>Class Component (Counter)</h2>
        {/* ✅ Correct usage - No props required currently */}
        <Counter />
        
        {/* The Counter component is self-contained with its own state management */}
        {/* TypeScript ensures all state operations are type-safe */}
      </section>
    </div>
  );
};

export default App;

// TYPESCRIPT BENEFITS DEMONSTRATED:
// 
// 1. Prop Validation: TypeScript catches invalid prop types at compile time
// 2. Required Props: Missing required props are flagged as errors
// 3. IntelliSense: IDEs provide auto-completion for component props
// 4. Refactoring Safety: Changing prop interfaces updates all usage sites
// 5. Documentation: Component interfaces serve as living documentation
