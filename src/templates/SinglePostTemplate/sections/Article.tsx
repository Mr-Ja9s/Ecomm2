"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/components/common/Link";
import {
  PostsProvider,
  usePosts,
} from "@/integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";

declare const wvcClient: {
  getCurrentWPQueryParams: () => Record<string, any>;
};

function formatDate(dateStr?: string) {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function getInitials(name?: string) {
  if (!name) return "VN";
  return name
    .split(" ")
    .map((n) => n.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function SinglePostConsumer() {
  const { posts, loading, error } = usePosts();
  const reduce = useReducedMotion();

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-4 w-32 bg-muted animate-pulse mb-6" />
        <div className="h-12 w-full bg-muted animate-pulse mb-4" />
        <div className="h-12 w-3/4 bg-muted animate-pulse mb-8" />
        <div className="aspect-[16/9] w-full bg-muted animate-pulse mb-8" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-muted animate-pulse" />
          <div className="h-4 w-full bg-muted animate-pulse" />
          <div className="h-4 w-5/6 bg-muted animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <p className="text-muted-foreground">
          {"Unable to load this post."}
        </p>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <p className="text-muted-foreground">{"Post not found."}</p>
      </div>
    );
  }

  const post = posts[0];
  const authorName = post.author?.name || "VENDI Team";
  const authorAvatar =
    post.author?.avatar?.["96"] || post.author?.avatar?.["48"];

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <motion.header
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-10 md:mb-14"
      >
        {post.categories && post.categories.length > 0 && (
          <div
            className="mb-6 flex flex-wrap gap-2"
            data-index={0}
          >
            {post.categories.map((cat, i) => (
              <span
                key={cat.id}
                data-index={i}
                className="inline-flex items-center px-3 py-1 text-xs uppercase tracking-widest bg-primary text-primary-foreground"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-foreground mb-6">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b border-border pb-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              {authorAvatar && (
                <AvatarImage src={authorAvatar} alt={authorName} />
              )}
              <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                {getInitials(authorName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {"Author"}
              </span>
              <span className="text-foreground font-medium">{authorName}</span>
            </div>
          </div>

          {post.date && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(post.date)}</span>
            </div>
          )}
        </div>
      </motion.header>

      {post.featuredImage && (
        <motion.figure
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="mb-12 md:mb-16 -mx-4 sm:-mx-6 lg:-mx-8"
        >
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full aspect-[16/9] object-cover"
            loading="lazy"
            decoding="async"
          />
        </motion.figure>
      )}

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="prose prose-lg max-w-none font-default text-foreground leading-relaxed [&_p]:mb-6 [&_p]:text-base [&_p]:md:text-lg [&_p]:leading-relaxed [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:md:text-4xl [&_h2]:font-medium [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:md:text-3xl [&_h3]:font-medium [&_h3]:mt-10 [&_h3]:mb-3 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-muted-foreground [&_img]:my-8"
        dangerouslySetInnerHTML={{ __html: post.content || post.excerpt || "" }}
      />

      <div className="mt-16 pt-10 border-t border-border">
        <Card className="bg-card border-0">
          <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8">
            <Avatar className="h-20 w-20 shrink-0">
              {authorAvatar && (
                <AvatarImage src={authorAvatar} alt={authorName} />
              )}
              <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                {getInitials(authorName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                {"About VENDI"}
              </div>
              <div className="font-serif text-2xl font-medium text-card-foreground mb-2">
                {authorName}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {
                  "VENDI delivers high-quality fashion with a seamless, modern shopping experience for every customer."
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </article>
  );
}

function RelatedPostsConsumer() {
  const { posts, loading } = usePosts();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[0, 1, 2].map((i) => (
          <div key={i} data-index={i} className="animate-pulse">
            <div className="aspect-[4/3] bg-muted mb-4" />
            <div className="h-6 bg-muted w-3/4 mb-2" />
            <div className="h-4 bg-muted w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <p className="text-muted-foreground text-center">
        {"No related posts found."}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {posts.slice(0, 3).map((post, i) => (
        <Link
          key={post.id}
          data-index={i}
          to={post.link || "#"}
          className="group block"
        >
          <article className="h-full flex flex-col">
            <div className="aspect-[4/3] overflow-hidden mb-5 bg-muted">
              {post.featuredImage ? (
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="w-full h-full bg-accent" />
              )}
            </div>
            {post.categories && post.categories.length > 0 && (
              <span className="text-xs uppercase tracking-widest text-primary mb-2">
                {post.categories[0].name}
              </span>
            )}
            <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
              {post.title}
            </h3>
            {post.date && (
              <div className="mt-auto pt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(post.date)}</span>
              </div>
            )}
          </article>
        </Link>
      ))}
    </div>
  );
}

export default function Article() {
  const [singleQuery, setSingleQuery] = useState<WP_Query | null>(null);
  const [relatedQuery, setRelatedQuery] = useState<WP_Query | null>(null);

  useEffect(() => {
    try {
      const currentParams =
        typeof wvcClient !== "undefined"
          ? wvcClient.getCurrentWPQueryParams()
          : { post_type: "post" };
      setSingleQuery(new WP_Query(currentParams));

      setRelatedQuery(
        new WP_Query({
          post_type: currentParams.post_type || "post",
          per_page: 3,
          orderby: "date",
          order: "desc",
        })
      );
    } catch {
      setSingleQuery(new WP_Query({ post_type: "post" }));
      setRelatedQuery(
        new WP_Query({ post_type: "post", per_page: 3 })
      );
    }
  }, []);

  return (
    <section data-section-id="33636"
      id="single-post-template-section"
      className="bg-background text-foreground"
    >
      {singleQuery && (
        <PostsProvider wp_query={singleQuery}>
          <SinglePostConsumer />
        </PostsProvider>
      )}

      <div className="border-t border-border bg-accent/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary mb-3">
                {"Read More"}
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground">
                {"Latest Updates"}
              </h2>
            </div>
            <Link to="/HomePage">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-foreground hover:text-background"
              >
                <ArrowLeft className="h-4 w-4" />
                {"Back Home"}
              </Button>
            </Link>
          </div>

          {relatedQuery && (
            <PostsProvider wp_query={relatedQuery}>
              <RelatedPostsConsumer />
            </PostsProvider>
          )}

          <div className="mt-16 flex justify-center">
            <Link to="/ShopPage">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                {"Visit Shop"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}