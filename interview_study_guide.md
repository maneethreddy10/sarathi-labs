# Codebase Explanation & Interview Study Guide

This guide breaks down the code we've written, explaining the purpose of each file and the logic behind the code. This will help you confidently explain the architecture and implementation details during your interview or review session.

## 1. Types & Data (`src/types/index.ts` & `src/data/index.ts`)

### `src/types/index.ts` (The Blueprint)
This file uses **TypeScript interfaces and types** to define the exact shape of our data. Interviewers look for this because it proves you understand data modeling and type safety.

```typescript
// A Union Type: Restricts status to only these three specific string values.
export type MachineStatus = "online" | "offline" | "attention";

// An Interface: Defines the exact structure of a Machine object.
export interface Machine {
  id: string;                 // Unique identifier (e.g., 'MCH-001')
  machineName: string;        // Display name
  location: string;           // Physical location
  status: MachineStatus;      // Uses the strict union type defined above
  lastSync: string;           // ISO date string representing the last ping
  temperature: number;        // Float value for temp in Celsius
  battery: number;            // Integer 0-100 for battery percentage
  attentionRequired: boolean; // Flag for urgent issues
}
```
**Why this matters for the interview:** Strong typing catches errors at compile-time rather than runtime. It acts as self-documenting code. 

---

## 2. Custom Hooks (`src/hooks/`)

Custom hooks encapsulate complex logic so our UI components stay clean. This demonstrates a deep understanding of React's lifecycle and reusability.

### `use-local-storage.ts`
This hook wraps the native `useState` and synchronizes it with the browser's `localStorage`.

```typescript
// Generics <T>: This hook can work with ANY data type (string, array, object).
export function useLocalStorage<T>(key: string, initialValue: T) {
  
  // Initialize state lazily (the function inside useState). 
  // It only runs once on initial mount, which is good for performance.
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // useCallback memoizes this function so it doesn't get recreated on every render.
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value;
        window.localStorage.setItem(key, JSON.stringify(nextValue)); // Save to storage
        return nextValue; // Update React state
      });
    },
    [key]
  );
  
  return [storedValue, setValue]; 
}
```

### `use-complaints.ts`
This acts as our "Local Backend". It manages the state, filtering, sorting, and pagination of complaints.

```typescript
export function useComplaints() {
  // Use our custom hook to persist complaints.
  const [complaints, setComplaints] = useLocalStorage("sarathi-complaints", initialComplaints);
  
  // useMemo is CRUCIAL here. It caches the filtered/sorted result.
  // It ONLY recalculates when complaints or search change.
  // This prevents expensive array operations on every single React render.
  const filtered = useMemo(() => {
    let result = [...complaints];
    // ... filtering logic ...
    return result;
  }, [complaints, search, statusFilter, sortDir]);

  return { complaints, filtered, paginated };
}
```

---

## 3. UI Components (The "shadcn" Pattern)
We built a custom component library in `src/components/ui`. This is highly regarded in interviews because it shows you can build scalable design systems.

### `src/components/ui/button.tsx` (Example of CVA)
```typescript
import { cva, type VariantProps } from "class-variance-authority";

// CVA (Class Variance Authority) lets us define a base style and multiple variants/sizes.
// It creates a scalable API for components.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg...", 
  {
    variants: {
      variant: {
        default: "bg-violet-600 text-white hover:bg-violet-700",
        destructive: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
      },
    }
  }
);

// forwardRef allows parent components to get a direct reference to the underlying DOM node
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        // We use our `cn` utility to merge the CVA variant classes with any custom className
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props} 
      />
    );
  }
);
```

---

## 4. Forms with React Hook Form & Zod
This is the industry standard for robust forms.

### `src/components/complaints/complaint-form.tsx`
```typescript
// 1. Define the Schema with Zod. This validates data BEFORE it hits our state.
const complaintSchema = z.object({
  machineId: z.string().min(1, "Please select a machine"),
  description: z.string().min(10, "Description must be at least 10 characters").max(500),
});

export function ComplaintForm({ onSubmit, onClose }: ComplaintFormProps) {
  // 2. Initialize React Hook Form
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(complaintSchema), // Connect Zod to React Hook Form
  });

  return (
    // handleSubmit wraps our handler, intercepting the form submission to run validation first
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* register("machineId") connects this input to RHF. */}
      <Select {...register("machineId")}>
        <option value="">Select a machine</option>
      </Select>
      {/* Display errors conditionally */}
      {errors.machineId && <p className="text-red-500">{errors.machineId.message}</p>}
    </form>
  );
}
```

---

## Key Talking Points for the Interview

If asked about your architectural decisions, mention these:

1. **"Why Vite?"**: It uses ES modules in the browser, meaning cold starts are instant and Hot Module Replacement (HMR) is incredibly fast compared to older tools like Create React App.
2. **"Why Tailwind?"**: It allows for rapid styling. Utilizing `clsx` and `tailwind-merge` (inside `src/lib/utils.ts`) ensures predictable behavior when combining utility classes, preventing CSS specificity bugs.
3. **"Why React Hook Form + Zod?"**: Controlled inputs (standard React state) cause a re-render on every single keystroke. React Hook Form uses uncontrolled inputs under the hood, significantly improving performance. Zod allows us to validate the data securely.
4. **"Why useMemo/useCallback?"**: The dashboard handles filtering, sorting, and pagination. By wrapping these in `useMemo`, we ensure these computationally heavier tasks only run when the dependencies (search query, data array) actually change, maintaining a smooth 60fps UI.
