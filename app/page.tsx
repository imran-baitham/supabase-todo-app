import { createClient } from '@/lib/supabase/server'

interface Todo {
  id: string
  user_id: string
  title: string
  description: string | null
  completed: boolean
  created_at: string
}
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createTodo, deleteTodo } from '@/app/actions/todos'
import { signout } from '@/app/actions/auth'

export default async function Page() {
  const supabase = await createClient()

  const { data: todos, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })
    .returns<Todo[]>()

  if (error) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <p className="text-red-500">Failed to load todos: {error.message}</p>
      </div>
    )
  }

  return (
    <div className="min-h-svh p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">My Todos</h1>
          <form action={signout}>
            <Button type="submit" variant="outline">
              Sign Out
            </Button>
          </form>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Todo</CardTitle>
            <CardDescription>Create a new todo item</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createTodo} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" placeholder="What needs to be done?" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" placeholder="Optional details..." />
              </div>
              <Button type="submit" className="w-fit">
                Add Todo
              </Button>
            </form>
          </CardContent>
        </Card>

        {todos && todos.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {todos.map((todo) => (
              <Card key={todo.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{todo.title}</CardTitle>
                    {todo.completed ? (
                      <Badge variant="default">Done</Badge>
                    ) : (
                      <Badge variant="secondary">Pending</Badge>
                    )}
                  </div>
                  {todo.description && (
                    <CardDescription>{todo.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <form action={deleteTodo} className="flex justify-end">
                    <input type="hidden" name="id" value={todo.id} />
                    <Button type="submit" variant="destructive" size="sm">
                      Delete
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
            <p className="text-muted-foreground">No todos yet. Create your first one above!</p>
          </div>
        )}
      </div>
    </div>
  )
}
