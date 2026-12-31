"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "../common/Icon";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  function jumpToShop(nextCategory?: string) {
    if (nextCategory) setCategory(nextCategory);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <header className={`site-header`}>
      <a className="wordmark" href="/" aria-label="LOWKEY home">
        <Image
          className={`w-[100px] h-[50px]`}
          src="/lowkey-logo.jpeg"
          alt="LOWKEY"
          width={120}
          height={100}
        />
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a className="nav-active" href="/">
          Home
        </a>
        <a href="/categories">Categories</a>
        <a href="/story">Our story</a>
      </nav>

      {/* {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>
            Shop all products
          </a>
          <a href="#story" onClick={() => setMenuOpen(false)}>
            Our story
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQs
          </a>
        </nav>
      )} */}
      <div className="flex items-center gap-8">
        <form
          className="search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            jumpToShop();
          }}
        >
          <Icon name="search" size={18} />
          <input
            aria-label="Search products"
            placeholder="Search your routine"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (event.target.value) setCategory("All");
            }}
          />
        </form>

        <div className="header-actions">
          <button
            className="icon-action account-action"
            //   onClick={() => setPanel("account")}
            //   aria-label={email ? "Your account" : "Sign in"}
          >
            <Icon name="user" />
            {/* <span>{email ? "Account" : "Sign in"}</span> */}
          </button>
          {/* <button
          className="icon-action"
          onClick={() => setPanel("wishlist")}
          aria-label={`Wishlist, ${wishlist.length} saved items`}
        >
          <span className="icon-with-count">
            <Icon name="heart" />
            {wishlist.length > 0 && <i>{wishlist.length}</i>}
          </span>
        </button> */}
          <button
            className="bag-action"
            //   onClick={() => setPanel("cart")}
            //   aria-label={`Shopping bag, ${cartCount} items`}
          >
            <Icon name="bag" />
            {/* <b>{cartCount}</b> */}
          </button>
          {/* <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button> */}
        </div>
      </div>
    </header>
  );
}
