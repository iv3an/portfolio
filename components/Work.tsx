import { projects } from "../content";
import { ProcessStepper } from "./ui/process-stepper";

export function Work() {
  return <ProcessStepper heading="Selected work" headingMuted="" stepLength={80} drawSpeed={1.45}
    steps={projects.map(p => ({
      title: p.label ?? p.title, tools: p.tools.join(" · "), question: p.question,
      description: p.details[0], notes: p.details[1], link: p.link
    }))} />;
}
