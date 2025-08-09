import { useDispatch, useSelector } from 'react-redux'
import PostsList from './components/PostsList'
import PostForm from './components/PostsList/PostsForm'
import { fetchPosts } from '@/store/postsThunks'
import { setCurrentPage } from '@/store/postsSlice'
import { useEffect, useRef, useCallback } from 'react'

function PostsPageInfiniteScroll() {
  const {
    postsList,
    currentPageNumber,
    postsNumberPerPage,
    totalPagesNumber,
    status,
    error,
  } = useSelector((state) => state.posts)

  const dispatch = useDispatch()
  const loaderRef = useRef(null)

  useEffect(() => {
    dispatch(
      fetchPosts({
        pageNumber: currentPageNumber,
        itemsPerPage: postsNumberPerPage,
        append: true
      })
    )
  }, [dispatch, currentPageNumber, postsNumberPerPage])

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0]
      if (target.isIntersecting && status !== 'loading' && currentPageNumber < totalPagesNumber) {
        dispatch(setCurrentPage(currentPageNumber + 1))
      }
    },
    [dispatch, currentPageNumber, totalPagesNumber, status]
  )

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: '20px',
      threshold: 0.1,
    }

    const observer = new IntersectionObserver(handleObserver, option)

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current)
      }
    }
  }, [handleObserver])

  return (
    <>
      <PostForm />
      <PostsList postsList={postsList} />

      {status === 'loading' && <div>Завантаження .... </div>}
      {status === 'failed' && <div>{error}</div>}

      <div ref={loaderRef} style={{ height: '20px' }}></div>
    </>
  )
}

export default PostsPageInfiniteScroll
