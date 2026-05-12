import { getEngine } from "@/lib/language-engine";
import { Nav } from "@/components/layout/Nav";
import { ClassroomClient } from "./ClassroomClient";

export function generateStaticParams() {
  const engine = getEngine();
  const sceneIds = Array.from(engine.scenes.keys());
  if (sceneIds.length === 0) {
    return [{ sceneId: "greetings" }];
  }
  return sceneIds.map((sceneId) => ({ sceneId }));
}

export default async function ScenePage({
  params,
}: {
  params: Promise<{ sceneId: string }>;
}) {
  const { sceneId } = await params;

  return (
    <div className="min-h-screen flex flex-col">
      <Nav variant="sub" title={sceneId} />

      <main className="flex-1 max-w-6xl mx-auto px-6 py-10 w-full">
        <ClassroomClient sceneId={sceneId} />
      </main>
    </div>
  );
}
