"use server";

import { PostState } from "@/components/post-list";
import { postsData } from "@/lib/post-data";

export async function getPosts(prevState: PostState): Promise<PostState> {
  const postLimit = 3;

  // 初期レンダリング
  if (!prevState.nextCursor) {
    // 3秒待つ
    const posts = postsData.slice(0, postLimit);

    return {
      posts,
      errorMessage: null,
      nextCursor: postLimit,
    };
  }

  // 3秒待つ
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const posts = postsData.slice(
    prevState.nextCursor,
    prevState.nextCursor + postLimit
  );

  const newPosts = [...prevState.posts, ...posts];

  if (posts.length < postLimit) {
    return {
      posts: newPosts,
      errorMessage: null,
      nextCursor: -1,
    };
  }

  return {
    posts: newPosts,
    errorMessage: null,
    nextCursor: prevState.nextCursor + postLimit,
  };
}
