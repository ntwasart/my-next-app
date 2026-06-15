"use client";

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from "next/font/google";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans" style={{
      backgroundImage: "url('/background.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed"
    }}>
      <main className="flex flex-col gap-1 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
        <div className="flex flex-row flex justify-start gap-6">
          <Image
            className="dark:invert"
            src="/profile.png"
            alt="ME Profile"
            width={100}
            height={20}
            priority
          />

          <div className="">
            <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              I'm Learning Next JS
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-200">I'm learning something new every day. <br />Adding something to my next app.</p>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">My Index Page</h2>
          <p className=" text-zinc-600 dark:text-zinc-400">
            I'm going to use this as my index page. <br />
            I'm going to include my stuff {" "}
            <Link
              href="/to-do-list"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Here, <br />
            </Link>{" "}
            and my contact info{" "}
            <Link
              href="#"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Here
            </Link>{" "}
            center.
          </p>
        </div>

        <div className="flex flex-col p-2 gap-3 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-solid border-black/[.08] px-5 transition-colors dark:border-white dark:hover:bg-white/[.2] md:w-[158px]"
            href="#"
          // target="_blank"
          // rel="noopener noreferrer"
          >
            <Image

              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Subscribe
          </a>
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:bg-black/[.04] dark:border-white dark:hover:bg-white/[.2] md:w-[158px]"
            href="#"
          // target="_blank"
          // rel="noopener noreferrer"
          ><Image
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Catch Up
          </a>
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:bg-black/[.04] dark:border-white dark:hover:bg-white/[.2] md:w-[158px]"
            href="#"
          // target="_blank"
          // rel="noopener noreferrer"
          ><Image
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Email Me
          </a>
        </div>
      </main>
    </div>
  );
}
