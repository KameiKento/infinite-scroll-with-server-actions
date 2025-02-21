import PostList from "@/components/post-list";
import { getPosts } from "./actions/post";

export default async function Home() {
  const initailState = {
    posts: [],
    errorMessage: null,
    nextCursor: undefined,
  };
  const { posts, errorMessage, nextCursor } = await getPosts(initailState);

  return (
    <div>
      <PostList
        posts={posts}
        errorMessage={errorMessage}
        nextCursor={nextCursor}
      />
    </div>
  );
}
