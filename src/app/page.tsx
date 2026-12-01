import { SceneLoader } from "@/components/three/SceneLoader";
import { getAllWorks } from "@/lib/work";

export default async function Page() {
  const works = await getAllWorks();
  return <SceneLoader works={works} />;
}