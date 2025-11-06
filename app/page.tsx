import { getAllTools } from '@/lib/tools-server';
import ToolsGrid from '@/components/ToolsGrid';

export default function Home() {
  const tools = getAllTools();

  return <ToolsGrid tools={tools} />;
}
