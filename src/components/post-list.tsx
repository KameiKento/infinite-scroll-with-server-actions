"use client";

import { startTransition, useActionState } from "react";
import PostCard from "./post-card";
import { getPosts } from "@/app/actions/post";

import { InView, useInView } from "react-intersection-observer";

export type Posts = {
  id: string;
  content: string;
};

export type PostState = {
  posts: Posts[] | [];
  errorMessage: string | null;
  nextCursor: number | undefined;
};

export default function PostList({
  posts,
  errorMessage,
  nextCursor,
}: PostState) {
  const { ref } = useInView({
    triggerOnce: true,
  });

  const [postState, action, isPending] = useActionState<PostState>(getPosts, {
    posts: posts,
    errorMessage: errorMessage,
    nextCursor: nextCursor,
  });
  return (
    <div className="flex flex-col gap-3 px-2 pt-2">
      {postState.posts.length !== 0 ? (
        postState.posts.map((post) => (
          <PostCard content={post.content} key={post.id} />
        ))
      ) : (
        <span>投稿がありません。</span>
      )}
      {postState.nextCursor === -1 && (
        <div className="text-center">最後の投稿です。</div>
      )}
      {isPending && <div className="text-center">読み込み中。。。</div>}
      <InView
        as="div"
        onChange={(inView) => {
          if (inView && postState.nextCursor !== -1 && !isPending) {
            startTransition(() => {
              action();
            });
          }
        }}
      >
        <div ref={ref}></div>
      </InView>
    </div>
  );
}
