"use client";

import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h2>Ashmit Gautam</h2>
      <Button>Suscribe</Button>
      <UserButton />
    </div>
  );
}
