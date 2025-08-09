import PostsItemCart from './PostsItemCart'

function PostsList({ postsList }) {
  return (
    <>
      {postsList.length ? (
        <div>
          {postsList.map((post) => (
            <PostsItemCart key={post.id} postsData={post} />
          ))}
        </div>
      ) : (
        <div>Список порожній</div>
      )}
    </>
  )
}

export default PostsList
