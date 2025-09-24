// src/components/ui/Form.tsx
import React from "react";

// A reusable, themed Label component
type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        // We apply our theme's text color for muted/secondary text
        className={`block text-sm font-medium text-muted-foreground ${className}`}
        {...props}
      />
    );
  }
);
Label.displayName = "Label";

// A reusable, themed Input component
type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        // Here we apply a consistent style for all our form inputs
        // It uses our theme's variables for colors, borders, etc.
        className={`w-full p-2 mt-1 rounded-md border bg-card text-foreground 
                    focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50
                    transition-colors duration-200 ${className}`}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
