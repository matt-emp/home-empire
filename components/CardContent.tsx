"use client";

interface CardContentProps {
  children: React.ReactNode;
}

export default function CardContent({ children }: CardContentProps) {
  return <div className="space-y-4">{children}</div>;
}
