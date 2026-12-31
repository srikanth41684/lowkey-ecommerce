"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Icon from "../common/Icon";
import { useStore } from "../store/StoreProvider";

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    authLoading,
    cartCount,
    setProductSearch,
    signOut,
    user,
  } = useStore();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  function searchProducts(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProductSearch(query.trim());
    setMenuOpen(false);
    router.push("/categories");
  }

  async function handleSignOut() {
    setSignOutError("");
    try {
      await signOut();
      setMenuOpen(false);
      router.push("/");
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : "Could not sign out.",
      );
    }
  }

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="LOWKEY home">
        <Image
          className="h-[50px] w-[100px]"
          src="/lowkey-logo.jpeg"
          alt="LOWKEY"
          width={120}
          height={100}
        />
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        <Link
          aria-current={isActivePath(pathname, "/") ? "page" : undefined}
          className={isActivePath(pathname, "/") ? "nav-active" : undefined}
          href="/"
        >
          Home
        </Link>
        <Link
          aria-current={
            isActivePath(pathname, "/categories") ? "page" : undefined
          }
          className={
            isActivePath(pathname, "/categories") ? "nav-active" : undefined
          }
          href="/categories"
        >
          Categories
        </Link>
        <Link
          aria-current={isActivePath(pathname, "/story") ? "page" : undefined}
          className={isActivePath(pathname, "/story") ? "nav-active" : undefined}
          href="/story"
        >
          Our story
        </Link>
      </nav>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Main navigation">
          <Link
            aria-current={isActivePath(pathname, "/") ? "page" : undefined}
            className={isActivePath(pathname, "/") ? "nav-active" : undefined}
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            aria-current={
              isActivePath(pathname, "/categories") ? "page" : undefined
            }
            className={
              isActivePath(pathname, "/categories") ? "nav-active" : undefined
            }
            href="/categories"
            onClick={() => setMenuOpen(false)}
          >
            Categories
          </Link>
          <Link
            aria-current={isActivePath(pathname, "/story") ? "page" : undefined}
            className={isActivePath(pathname, "/story") ? "nav-active" : undefined}
            href="/story"
            onClick={() => setMenuOpen(false)}
          >
            Our story
          </Link>
          <Link
            aria-current={isActivePath(pathname, "/track") ? "page" : undefined}
            className={isActivePath(pathname, "/track") ? "nav-active" : undefined}
            href="/track"
            onClick={() => setMenuOpen(false)}
          >
            Track an order
          </Link>
          {user && (
            <>
              <Link
                aria-current={
                  isActivePath(pathname, "/orders") ? "page" : undefined
                }
                className={
                  isActivePath(pathname, "/orders") ? "nav-active" : undefined
                }
                href="/orders"
                onClick={() => setMenuOpen(false)}
              >
                My orders
              </Link>
              <button type="button" onClick={handleSignOut}>
                Sign out
              </button>
            </>
          )}
        </nav>
      )}

      <div className="header-tools flex items-center gap-3 sm:gap-5 lg:gap-8">
        <form className="search-form" role="search" onSubmit={searchProducts}>
          <Icon name="search" size={18} />
          <input
            aria-label="Search products"
            placeholder="Search your routine"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit" aria-label="Search products">
            <Icon name="arrow" size={16} />
          </button>
        </form>

        <div className="header-actions">
          <Link
            className="icon-action account-action"
            href={user ? "/orders" : "/login"}
            aria-label={user ? `Account for ${user.name}` : "Sign in"}
          >
            <Icon name="user" />
            <span>{authLoading ? "Account" : user ? user.name : "Sign in"}</span>
          </Link>
          {user && (
            <button
              className="icon-action hidden sm:inline-flex"
              type="button"
              onClick={handleSignOut}
            >
              Sign out
            </button>
          )}
          <Link
            className="bag-action"
            href="/cart"
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <Icon name="bag" />
            <span className="hidden md:inline">Bag</span>
            {cartCount > 0 && <b>{cartCount}</b>}
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {signOutError && (
        <span className="sr-only" role="alert">
          {signOutError}
        </span>
      )}
    </header>
  );
}
