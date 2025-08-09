import { createPost } from '@/store/postsThunks'
import { useDispatch } from 'react-redux'
import { useState } from 'react'


function PostForm() {
   const [title, setTitle] = useState('')
   const [body, setBody] = useState('')
   const [authorId, setAuthorId] = useState('')

   const dispatch = useDispatch()

   const handleCreate = () => {
     const newPost = {
       title,
       body,
       authorId,
       likesNumber: 0,
       dislikesNumber: 0,
     }
     dispatch(createPost(newPost))
       setTitle('')
       setBody('')
       setAuthorId('')
   }

  return (
   <div className="bg-white shadow-md rounded-xl p-6 mb-6 border border-gray-200 hover:shadow-lg transition-shadow space-y-5">
      <label className="block">
         <span className="block text-lg font-semibold text-gray-800 mb-1">Заголовок</span>
         <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-grey-400"
            placeholder="Введіть заголовок поста"
         />
      </label>

      <label className="block">
         <span className="block text-lg font-semibold text-gray-800 mb-1">Текст</span>
         <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full p-3 border border-gray-300 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-grey-400 resize-none"
            rows="4"
            placeholder="Введіть текст поста"
         />
      </label>

      <label className="block">
         <span className="block text-lg font-semibold text-gray-800 mb-1">ID Автора</span>
         <input
            type="text"
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
            className="w-full p-3 border border-gray-300 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-grey-400"
            placeholder="Введіть ID автора"
         />
      </label>

      <div className="pt-2">
         <button
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium px-5 py-3 rounded-lg transition-colors focus:ring-red-400 cursor-pointer"
            onClick={handleCreate}
         > Додати пост
         </button>
      </div>
   </div>
  )
}

export default PostForm
