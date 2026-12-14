"use client";

import { useEffect, useState } from "react";
import { loadClient } from "@/utils/supabase/lazyClient";
import { addFavorite, removeFavoriteByVariant } from "@/app/productos/actions";

const favoriteKey = (productSlug, variantSlug) =>
  `${productSlug}/${variantSlug}`;

// Sesión + favoritos de la usuaria. Con productSlug solo carga los favoritos
// de ese producto (página de producto); sin él, todos (grilla del inicio).
export default function useFavorites(productSlug = null) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favoriteKeys, setFavoriteKeys] = useState(new Set());
  const [pendingKeys, setPendingKeys] = useState(new Set());

  useEffect(() => {
    let isCancelled = false;
    let subscription;

    const start = (supabase) => {
      const loadFavorites = async (userId) => {
        let query = supabase
          .from("favorites")
          .select("product_slug, variant_slug")
          .eq("user_id", userId);
        if (productSlug) query = query.eq("product_slug", productSlug);
  
        const { data } = await query;
        if (isCancelled) return;
        setFavoriteKeys(
          new Set(
            (data ?? []).map((row) =>
              favoriteKey(row.product_slug, row.variant_slug),
            ),
          ),
        );
      };
  
      supabase.auth.getSession().then(({ data }) => {
        if (isCancelled) return;
        const user = data.session?.user;
        setIsLoggedIn(Boolean(user));
        if (user) loadFavorites(user.id);
      });
  
      ({ data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setIsLoggedIn(Boolean(session));
          if (session?.user) {
            loadFavorites(session.user.id);
          } else {
            setFavoriteKeys(new Set());
          }
        },
      ));
    };

    loadClient().then((supabase) => {
      if (!isCancelled) start(supabase);
    });

    return () => {
      isCancelled = true;
      subscription?.unsubscribe();
    };
  }, [productSlug]);

  const isFavorited = (productSlug, variantSlug) =>
    favoriteKeys.has(favoriteKey(productSlug, variantSlug));

  const toggleFavorite = (productSlug, variantSlug) => {
    const key = favoriteKey(productSlug, variantSlug);
    if (pendingKeys.has(key)) return;

    const wasFavorited = favoriteKeys.has(key);
    setPendingKeys((prev) => new Set(prev).add(key));

    const request = wasFavorited
      ? removeFavoriteByVariant({ productSlug, variantSlug })
      : addFavorite({ productSlug, variantSlug });

    request
      .then(() => {
        setFavoriteKeys((prev) => {
          const next = new Set(prev);
          if (wasFavorited) {
            next.delete(key);
          } else {
            next.add(key);
          }
          return next;
        });
      })
      .finally(() => {
        setPendingKeys((prev) => {
          const next = new Set(prev);
          next.delete(key);
          return next;
        });
      });
  };

  return { isLoggedIn, isFavorited, toggleFavorite };
}
