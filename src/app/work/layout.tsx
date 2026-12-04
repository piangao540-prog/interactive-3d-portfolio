import { SiteHeader } from "@/components/site-header";

export default function WorkLayout({ children }: LayoutProps<"/work">) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="flex-1">{children}</div>
    </div>
  );
}
