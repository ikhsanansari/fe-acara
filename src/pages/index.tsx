import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { Button } from "@heroui/react";
import PageHead from "@/components/commons/PageHead";

const geistSans = Geist({
  variable: "--sans-serif",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--arial",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} font-sans grid grid-rows-[20px_1fr_20px]  justify-items-center  p-8   `}
    >
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <PageHead title="Home"/>
        <Button color="warning"> klik </Button>
      </main>
     
    </div>
  );
}
