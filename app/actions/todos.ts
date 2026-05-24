'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function createTodo(formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const description = formData.get('description') as string

  if (!title?.trim()) {
    throw new Error('Title is required')
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  const { error } = await supabase.from('todos').insert({
    user_id: user.id,
    title: title.trim(),
    description: description?.trim() || null,
  })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/')
}

export async function deleteTodo(formData: FormData) {
  const supabase = await createClient()

  const id = formData.get('id') as string

  if (!id) {
    throw new Error('Todo ID is required')
  }

  const { error } = await supabase.from('todos').delete().eq('id', id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/')
}
