"use client";

import Link from "next/link";
import Image from "next/image";
import profile from "../public/assets/images/logo.svg";
import { signIn, signOut, getProviders } from "next-auth/react";
import { useEffect, useState } from "react";

const Nav = () => {
  const [providers, setProviders] = useState(null);

  useEffect(() => {
    const setProvider = async () => {
      const response = await getProviders();
      setProviders(response);
    };

    setProvider();
  }, []);

  const isUserLogin = true;

  // const isUserLogin = false;

  return (
    <nav className="flex justify-between items-center w-full p-4">
      <Link href="/" className="flex gap-2 flex-center items-center">
        <Image
          src="/assets/images/logo.svg"
          alt="logo"
          width={30}
          height={30}
          className="object-contain"
        />
        <p className="logo_text">Promptopia</p>
      </Link>

      {isUserLogin ? (
        <div className="flex gap-3 flex-center items-center nav_text">
          <Link href="/create-prompt" className="black_btn">
            Create Post
          </Link>

          <button type="button" onClick={signOut} className="outline_btn">
            Sign Out
          </button>

          <Link href="/profile">
            <Image
              src={profile}
              width={37}
              height={37}
              className="rounded-full"
              alt="profile"
            />
          </Link>
        </div>
      ) : (
        <>
          {providers &&
            Object.values(providers).map((provider) => {
              <button
                type="button"
                onClick={() => signIn(provider.id)}
                className="outline_btn"
              >
                Sign In
              </button>;
            })}
        </>
      )}
    </nav>
  );
};

export default Nav;
