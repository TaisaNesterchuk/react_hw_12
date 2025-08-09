import { createSlice } from '@reduxjs/toolkit'
import { fetchPosts } from './postsThunks'
import { createPost } from './postsThunks'
import { deletePost } from './postsThunks'

const initialState = {
  postsList: [],

  currentPageNumber: 1,
  postsNumberPerPage: 5,
  totalPagesNumber: 1,

  status: 'idle',
  error: null,
}

export const postsSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    setCurrentPage: (state, action) => {
      state.currentPageNumber = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'success'
         if (action.payload.append) {
            state.postsList = [...state.postsList, ...action.payload.items]
         } else {
            state.postsList = action.payload.items
         }
         
        const paginationData = action.payload.pagination
        state.currentPageNumber = paginationData.currentPage
        state.postsNumberPerPage = paginationData.pageSize
        state.totalPagesNumber = paginationData.totalPages
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })

      .addCase(createPost.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.status = 'success'
        state.postsList.push(action.payload)
      })
      .addCase(createPost.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })

      .addCase(deletePost.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.status = 'success'
        state.postsList = state.postsList.filter(
          (post) => post.id !== action.payload.id
        )
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })  
  },
})


export const { setCurrentPage } = postsSlice.actions

export default postsSlice.reducer
