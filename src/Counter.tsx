// Code 02 - Counter Component Conversion to TypeScript
//
// CONVERSION STEPS EXPLANATION:
// 1. Import React and Component with proper TypeScript support
// 2. Define interfaces for component state and props (if needed)
// 3. Add generic type parameters to the Component class
// 4. Add explicit type annotations for methods and state
// 5. Fix the JSX syntax error in the original code

import React, { Component } from 'react';

// Step 1: Define an interface for the component's state
// This ensures type safety for the state object
interface CounterState {
  count: number; // The count must be a number type
}

// Step 2: Define props interface (even if empty, it's good practice)
// This makes the component ready for future prop additions
interface CounterProps {
  // Currently no props, but interface is ready for expansion
  // Example: initialCount?: number; (optional prop)
}

// Step 3: Convert class component to TypeScript
// Add generic type parameters: Component<PropsType, StateType>
// This provides full type checking for props, state, and methods
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Add explicit type annotation to state
  // TypeScript now knows the exact shape of the state object
  state: CounterState = {
    count: 0
  };

  // Step 5: Add type annotation to the increment method
  // The arrow function syntax is preserved for proper 'this' binding
  increment = (): void => {
    // TypeScript ensures state updates follow the defined interface
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Add return type annotation to render method
  // React.ReactElement clearly indicates this method returns JSX
  render(): React.ReactElement {
    // Step 7: Fix the JSX syntax error from the original code
    // The return statement was incorrectly formatted - fixed the parentheses
    return (
      <div>
        {/* TypeScript ensures this.state.count is definitely a number */}
        <p>Count: {this.state.count}</p>
        {/* TypeScript validates the onClick handler matches expected signature */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 8: Export remains the same - TypeScript compatible
export default Counter;

// BENEFITS OF THIS CONVERSION:
// - State type safety: Prevents invalid state assignments
// - Method type checking: Ensures methods have correct signatures
// - IntelliSense support: Better auto-completion in IDEs
// - Compile-time error detection: Catches errors before runtime
// - Self-documenting code: Interfaces serve as documentation
// - Refactoring safety: TypeScript helps when changing component structure

// ADDITIONAL IMPROVEMENTS MADE:
// - Fixed JSX syntax error in the original return statement
// - Added proper type annotations throughout
// - Structured code with clear comments explaining each step
// - Made the component ready for future enhancements with typed props interface
