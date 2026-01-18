import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="font-extrabold text-4xl mb-6 ">SnippetVault</h1>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">AllSnippets</h1>
        <Link href={"/snippet/new"}>
          <Button variant="outline">New</Button>
        </Link>

      </div>
    </div>
  );
}
