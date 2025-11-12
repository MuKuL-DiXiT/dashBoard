import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuthStore } from '@/store/authStore'
import { itemSchema, ItemInput } from '@/lib/schemas'
import api from '@/lib/api'

interface Item {
  _id: string
  title: string
  description: string
  createdAt: string
}

export default function Dashboard() {
  const router = useRouter()
  const { user, isLoading, fetchUser, logout } = useAuthStore()
  const [items, setItems] = useState<Item[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<ItemInput>({
    resolver: zodResolver(itemSchema),
  })

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [isLoading, user, router])

  useEffect(() => {
    if (user) {
      loadItems()
    }
  }, [user, page, search])

  const loadItems = async () => {
    try {
      const res = await api.get(`/items?page=${page}&limit=10&q=${search}`)
      setItems(res.data.items)
      setTotal(res.data.total)
    } catch (error) {
      console.error('Failed to load items')
    }
  }

  const onSubmit = async (data: ItemInput) => {
    try {
      if (editingId) {
        await api.put(`/items/${editingId}`, data)
        setEditingId(null)
      } else {
        await api.post('/items', data)
      }
      reset()
      setShowForm(false)
      loadItems()
    } catch (error) {
      console.error('Failed to save item')
    }
  }

  const handleEdit = (item: Item) => {
    setEditingId(item._id)
    setValue('title', item.title)
    setValue('description', item.description || '')
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return
    try {
      await api.delete(`/items/${id}`)
      loadItems()
    } catch (error) {
      console.error('Failed to delete item')
    }
  }

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setShowForm(false)
    reset()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!user) return null

  const totalPages = Math.ceil(total / 10)
  const isAdmin = user.role === 'Admin'

  return (
    <div className={`min-h-screen ${isAdmin ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <nav className={`${isAdmin ? 'bg-black text-white' : 'bg-white'} border-b ${isAdmin ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">
              Welcome, {user.name}
            </h1>
            <p className={`text-sm ${isAdmin ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
              {isAdmin ? 'Admin Dashboard' : ' User Dashboard'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className={`px-4 py-2 border rounded-lg transition ${
              isAdmin 
                ? 'border-gray-600 text-white hover:bg-gray-800' 
                : 'border-black hover:bg-gray-50'
            }`}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {isAdmin && (
          <div className="mb-6 bg-gradient-to-r from-gray-800 to-black text-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold mb-2">Admin Overview</h2>
            <div className="flex gap-8 mt-4">
              <div>
                <p className="text-gray-400 text-sm">Total Items</p>
                <p className="text-3xl font-bold">{total}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Current Page</p>
                <p className="text-3xl font-bold">{page}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Access Level</p>
                <p className="text-3xl font-bold">All</p>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6 flex gap-4">
          <input
            type="text"
            placeholder="Search items..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none ${
              isAdmin 
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-gray-500' 
                : 'border-gray-300 focus:border-black'
            }`}
          />
          <button
            onClick={() => setShowForm(!showForm)}
            className={`px-6 py-2 rounded-lg transition ${
              isAdmin
                ? 'bg-white text-black hover:bg-gray-200'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {showForm ? 'Cancel' : 'New Item'}
          </button>
        </div>

        {showForm && (
          <div className={`mb-6 rounded-2xl p-6 shadow-sm ${
            isAdmin 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <h2 className={`text-xl font-bold mb-4 ${isAdmin ? 'text-white' : ''}`}>
              {editingId ? 'Edit Item' : 'Create New Item'}
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <input
                  {...register('title')}
                  placeholder="Title"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                    isAdmin
                      ? 'bg-gray-900 border-gray-600 text-white placeholder-gray-500 focus:border-gray-500'
                      : 'border-gray-300 focus:border-black'
                  }`}
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>
              <div>
                <textarea
                  {...register('description')}
                  placeholder="Description (optional)"
                  rows={3}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                    isAdmin
                      ? 'bg-gray-900 border-gray-600 text-white placeholder-gray-500 focus:border-gray-500'
                      : 'border-gray-300 focus:border-black'
                  }`}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className={`px-6 py-2 rounded-lg transition ${
                    isAdmin
                      ? 'bg-white text-black hover:bg-gray-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className={`px-6 py-2 border rounded-lg transition ${
                      isAdmin
                        ? 'border-gray-600 text-white hover:bg-gray-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {items.length === 0 ? (
          <div className={`rounded-2xl p-12 text-center ${
            isAdmin 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <p className={isAdmin ? 'text-gray-400' : 'text-gray-500'}>
              No items found. Create your first item!
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item._id}
                  className={`rounded-2xl p-6 shadow-sm hover:shadow-md transition ${
                    isAdmin
                      ? 'bg-gray-800 border border-gray-700'
                      : 'bg-white border border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className={`text-xl font-semibold mb-2 ${isAdmin ? 'text-white' : ''}`}>
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className={`mb-2 ${isAdmin ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.description}
                        </p>
                      )}
                      <p className={`text-sm ${isAdmin ? 'text-gray-500' : 'text-gray-400'}`}>
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(item)}
                        className={`px-4 py-2 border rounded-lg transition text-sm ${
                          isAdmin
                            ? 'border-gray-600 text-white hover:bg-gray-700'
                            : 'border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className={`px-4 py-2 border rounded-lg transition text-sm ${
                          isAdmin
                            ? 'border-red-900 text-red-400 hover:bg-red-950'
                            : 'border-red-300 text-red-600 hover:bg-red-50'
                        }`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-6 flex justify-center gap-2">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  className={`px-4 py-2 border rounded-lg disabled:opacity-50 transition ${
                    isAdmin
                      ? 'border-gray-600 text-white hover:bg-gray-800'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Previous
                </button>
                <span className={`px-4 py-2 ${isAdmin ? 'text-white' : ''}`}>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                  className={`px-4 py-2 border rounded-lg disabled:opacity-50 transition ${
                    isAdmin
                      ? 'border-gray-600 text-white hover:bg-gray-800'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
