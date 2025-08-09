import MainLayout from '@/layouts/MainLayout'
import PostsPageInfiniteScroll from '@/pages/PostsPage/PostsPageInfiniteScroll'
import Home from '@/pages/Home'
import PostsPage from '@/pages/PostsPage'

import { createBrowserRouter } from 'react-router'

export const routes = [
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
        handler: {
          title: 'Home',
        },
      },
      {
        path: 'posts',
        Component: PostsPage,
        handler: {
          title: 'Posts',
        },
      },
      {
        path: 'postsInfinite',
        Component: PostsPageInfiniteScroll,
        handler: {
          title: 'PostsInfiniteScroll',
        },
      },
    ],
  },
]

const router = createBrowserRouter(routes)

export default router
