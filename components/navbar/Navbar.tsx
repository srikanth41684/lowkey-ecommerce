"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { requestJson } from "@/lib/client-api";
import type { Product } from "@/lib/catalog";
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
  const [searchState, setSearchState] = useState<{
    query: string;
    suggestions: Product[];
    loading: boolean;
    error: string;
  }>({ query: "", suggestions: [], loading: false, error: "" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [signOutLoading, setSignOutLoading] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const search = query.trim();
    if (search.length < 2) return;

    const controller = new AbortController();
    let active = true;
    const timeoutId = window.setTimeout(() => {
      setSearchState({ query: search, suggestions: [], loading: true, error: "" });
      const params = new URLSearchParams({ search });
      void requestJson<{ products: Product[] }>(
        `/api/products?${params.toString()}`,
        { signal: controller.signal },
      )
        .then((result) => {
          if (active) {
            setSearchState({
              query: search,
              suggestions: result.products,
              loading: false,
              error: "",
            });
          }
        })
        .catch((error: unknown) => {
          if (active && !controller.signal.aborted) {
            setSearchState({
              query: search,
              suggestions: [],
              loading: false,
              error:
                error instanceof Error
                  ? error.message
                  : "Product search could not be completed.",
            });
          }
        })
    }, 300);

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!searchContainerRef.current?.contains(event.target)) {
        setSearchOpen(false);
      }
      if (!profileMenuRef.current?.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const normalizedQuery = query.trim();
  const currentSearch =
    searchState.query === normalizedQuery ? searchState : null;
  const searchLoading =
    normalizedQuery.length >= 2 && (!currentSearch || currentSearch.loading);
  const suggestions = currentSearch?.suggestions ?? [];
  const searchError = currentSearch?.error ?? "";

  function searchProducts(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProductSearch(normalizedQuery);
    setQuery("");
    setSearchOpen(false);
    setMenuOpen(false);
    router.push("/categories");
  }

  async function handleSignOut() {
    setSignOutError("");
    setSignOutLoading(true);
    try {
      await signOut();
      setMenuOpen(false);
      setProfileOpen(false);
      router.push("/");
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : "Could not sign out.",
      );
    } finally {
      setSignOutLoading(false);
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
        </nav>
      )}

      <div className="header-tools flex items-center gap-3 sm:gap-5 lg:gap-8">
        <div className="search-container" ref={searchContainerRef}>
          <form className="search-form" role="search" onSubmit={searchProducts}>
            <Icon name="search" size={18} />
            <input
              aria-label="Search products"
              aria-controls="product-search-results"
              aria-autocomplete="list"
              placeholder="Search your routine"
              value={query}
              onFocus={() => {
                if (normalizedQuery.length >= 2) setSearchOpen(true);
              }}
              onChange={(event) => {
                setQuery(event.target.value);
                setSearchOpen(true);
              }}
            />
            <button type="submit" aria-label="Search products">
              <Icon name="arrow" size={16} />
            </button>
          </form>
          {searchOpen && normalizedQuery.length >= 2 && (
            <div
              className="search-suggestions"
              id="product-search-results"
              aria-label="Product search suggestions"
            >
              {searchLoading ? (
                <p className="search-message" role="status">
                  Searching products…
                </p>
              ) : searchError ? (
                <p className="search-message search-error" role="alert">
                  {searchError}
                </p>
              ) : suggestions.length === 0 ? (
                <p className="search-message" role="status">
                  No products found.
                </p>
              ) : (
                <ul className="search-suggestions-list">
                  {suggestions.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={() => {
                          setQuery("");
                          setSearchOpen(false);
                          setMenuOpen(false);
                        }}
                      >
                        <span className="search-result-image">
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="44px"
                          />
                        </span>
                        <span className="search-result-copy">
                          <strong>{product.name}</strong>
                          <span>{product.category}</span>
                        </span>
                        <span className="search-result-price">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                className="search-all-results"
                href="/categories"
                onClick={() => {
                  setProductSearch(query.trim());
                  setQuery("");
                  setSearchOpen(false);
                  setMenuOpen(false);
                }}
              >
                View all results
              </Link>
            </div>
          )}
        </div>

        <div className="header-actions">
          <div className="profile-menu-container" ref={profileMenuRef}>
            {user ? (
              <>
                <button
                  aria-expanded={profileOpen}
                  aria-label={`Open account menu for ${user.name}`}
                  className="profile-avatar-button"
                  type="button"
                  onClick={() => {
                    setProfileOpen((open) => !open);
                    setMenuOpen(false);
                  }}
                >
                  <span aria-hidden="true" className="profile-avatar">
                    {user.name.trim().charAt(0).toUpperCase() || "U"}
                  </span>
                </button>
                {profileOpen && (
                  <div className="profile-dropdown">
                    <div className="profile-dropdown-user">
                      <p className="profile-dropdown-name">{user.name}</p>
                      <p className="profile-dropdown-email">{user.email}</p>
                    </div>
                    <Link
                      aria-current={
                        isActivePath(pathname, "/orders") ? "page" : undefined
                      }
                      href="/orders"
                      onClick={() => setProfileOpen(false)}
                    >
                      My orders
                    </Link>
                    <button
                      disabled={signOutLoading}
                      type="button"
                      onClick={handleSignOut}
                    >
                      {signOutLoading ? "Signing out…" : "Sign out"}
                    </button>
                    {signOutError && (
                      <p className="profile-dropdown-error" role="alert">
                        {signOutError}
                      </p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <Link
                className="icon-action account-action"
                href="/login"
                aria-label="Sign in"
              >
                <Icon name="user" />
                <span>{authLoading ? "Account" : "Sign in"}</span>
              </Link>
            )}
          </div>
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
            onClick={() => {
              setMenuOpen((open) => !open);
              setProfileOpen(false);
            }}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
