export interface ApiComment {
  id: number
  userId: number
  username: string
  fullName: string
  roomId: number
  roomName: string
  content: string
  rating: number
  createdAt: string
  updatedAt: string
}

interface CreateCommentPayload {
  roomId: number
  content: string
  rating: number
}

export const useComments = () => {
  const { apiFetch } = useApi()

  const createComment = (payload: CreateCommentPayload) =>
    apiFetch<ApiComment>('/comments', { method: 'POST', body: payload })

  return { createComment }
}