import { HomeworkTool } from "@/components/homework-tool";

export default function HomeworkPage() {
  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div>
        <p className="text-sm font-semibold text-mint">Homework Solver</p>
        <h1 className="mt-1 text-3xl font-bold">Understand the answer, not just the result</h1>
      </div>
      <HomeworkTool />
    </div>
  );
}
