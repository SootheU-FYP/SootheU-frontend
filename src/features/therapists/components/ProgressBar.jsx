// // export default ProgressBar
// import React from 'react';
// import { Check } from 'lucide-react';

// const STEPS = [
//   { label: 'Personal' },
//   { label: 'Identity' },
//   { label: 'Education' },
//   { label: 'Experience' },
//   { label: 'Professional' },
// ];

// export default function ProgressBar({ currentStep, totalSteps }) {
//   return (
//     <div className="mb-10">
//       {/* Step bubbles */}
//       <div className="relative flex items-center justify-between">
//         {/* connecting line */}
//         <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
//         <div
//           className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500"
//           style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
//         />

//         {STEPS.slice(0, totalSteps).map((step, i) => {
//           const stepNum  = i + 1;
//           const done     = stepNum < currentStep;
//           const active   = stepNum === currentStep;

//           return (
//             <div key={stepNum} className="relative z-10 flex flex-col items-center gap-1.5">
//               <div
//                 className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
//                   border-2 transition-all duration-300
//                   ${done   ? 'bg-primary border-primary text-primary-foreground'   : ''}
//                   ${active ? 'bg-primary border-primary text-primary-foreground ring-4 ring-primary/20' : ''}
//                   ${!done && !active ? 'bg-card border-border text-muted-foreground' : ''}`}
//               >
//                 {done ? <Check className="w-5 h-5" /> : stepNum}
//               </div>
//               <span
//                 className={`text-xs font-medium hidden sm:block
//                   ${active ? 'text-primary' : done ? 'text-muted-foreground' : 'text-muted-foreground/60'}`}
//               >
//                 {step.label}
//               </span>
//             </div>
//           );
//         })}
//       </div>

//       {/* Text summary */}
//       <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
//         <span>Step {currentStep} of {totalSteps}</span>
//         <span className="text-primary font-medium">
//           {Math.round((currentStep / totalSteps) * 100)}% complete
//         </span>
//       </div>
//     </div>
//   );
// }

import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { label: 'Personal' },
  { label: 'Identity' },
  { label: 'Education' },
  { label: 'Experience' },
  { label: 'Professional' },
];

export default function ProgressBar({ currentStep, totalSteps }) {
  return (
    <div className="mb-10">
      {/* Step bubbles */}
      <div className="relative flex items-center justify-between">
        {/* connecting line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
        <div
          className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />

        {STEPS.slice(0, totalSteps).map((step, i) => {
          const stepNum  = i + 1;
          const done     = stepNum < currentStep;
          const active   = stepNum === currentStep;

          return (
            <div key={stepNum} className="relative z-10 flex flex-col items-center gap-1.5">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                  border-2 transition-all duration-300
                  ${done   ? 'bg-primary border-primary text-primary-foreground'   : ''}
                  ${active ? 'bg-primary border-primary text-primary-foreground ring-4 ring-primary/20' : ''}
                  ${!done && !active ? 'bg-card border-border text-muted-foreground' : ''}`}
              >
                {done ? <Check className="w-5 h-5" /> : stepNum}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block
                  ${active ? 'text-primary' : done ? 'text-muted-foreground' : 'text-muted-foreground/60'}`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Text summary */}
      <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
        <span>Step {currentStep} of {totalSteps}</span>
        <span className="text-primary font-medium">
          {Math.round((currentStep / totalSteps) * 100)}% complete
        </span>
      </div>
    </div>
  );
}
