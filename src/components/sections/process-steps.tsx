import { processSteps } from "@/lib/site-config";

export function ProcessSteps() {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
      {processSteps.map((step) => (
        <div key={step.number} className="flex flex-col gap-3">
          <span className="text-4xl font-semibold tracking-tight text-cobalt/30">
            {step.number}
          </span>
          <h3 className="text-lg font-semibold tracking-tight">
            {step.title}
          </h3>
          <p className="text-slate leading-relaxed">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
