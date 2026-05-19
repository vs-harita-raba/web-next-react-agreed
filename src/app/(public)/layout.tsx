import PublicGuard from "@/components/PublicGuard";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublicGuard>{children}</PublicGuard>;
}
