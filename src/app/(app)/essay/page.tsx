import { EssayTool } from "@/components/essay-tool";

export default function EssayPage() {
  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div>
        <p className="text-sm font-semibold text-mint">AI Essay Helper</p>
        <h1 className="mt-1 text-3xl font-bold">Draft essays with structure and voice</h1>
      </div>
      <EssayTool />
    </div>
  );
}
