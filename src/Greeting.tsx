// Code 01 - Greeting Component Conversion to TypeScript
// 
// CONVERSION STEPS EXPLANATION:
// 1. Keep the React import as-is (TypeScript compatible)
// 2. Define a TypeScript interface for component props
// 3. Add type annotations to the functional component
// 4. Export with proper TypeScript syntax

import React from 'react';

// Step 1: Define an interface for the component props
// This replaces the implicit prop destructuring with explicit typing
// The interface ensures type safety and provides IntelliSense support
interface GreetingProps {
  name: string; // The 'name' prop must be a string type
}

// Step 2: Convert the functional component to TypeScript
// Add React.FC (Functional Component) type with the props interface
// This provides better type checking and auto-completion
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: The JSX return remains the same
  // TypeScript will infer the return type as JSX.Element
  return <div>Hello, {name}!</div>;
};

// Step 4: Export remains the same - TypeScript compatible
export default Greeting;

// BENEFITS OF THIS CONVERSION:
// - Type safety: Props are validated at compile time
// - Better IDE support: Auto-completion and error detection
// - Self-documenting: Interface clearly shows what props are expected
// - Prevents runtime errors: Catches type mismatches before runtime
