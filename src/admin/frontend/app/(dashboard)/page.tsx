'use client'
/* eslint-disable react-hooks/set-state-in-effect -- data is loaded asynchronously after the component mounts. */

import { useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  LayoutDashboard, Package, Eye, Route as RouteIcon, Image as ImageIcon,
  MessageSquareQuote, HelpCircle, Phone, Settings, Bell, LogOut, Search,
  Plus, Edit3, Trash2, Info, Sun, Moon, Star, GripVertical, ChevronLeft,
  ChevronRight, Filter, Upload, Save, RotateCcw, ExternalLink, TrendingUp,
  Sparkles, Menu, EyeOff,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from '@/components/ui/dropdown-menu'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { getSupabaseClient } from '@/admin/backend/lib/supabase/client'

type Product = {
  id: string; nama: string; deskripsi: string; harga250: number; harga500: number; stok: number
  varian: string; badge: string; bestSeller: boolean; foto: string; tokopediaLink: string
  status: 'Tersedia' | 'Habis'; createdAt: string
}
type Stats = { total: number; bestSeller: number }
type Misi = { id: string; isi: string }
type Timeline = { id: string; tahun: string; judul: string; deskripsi: string }
type GalleryItem = { id: string; gambar: string; caption: string }
type Testimonial = { id: string; nama: string; kota: string; rating: number; isi: string; foto: string; aktif: boolean }
type Faq = { id: string; pertanyaan: string; jawaban: string }
type Contact = { alamat: string; whatsapp: string; email: string; instagram: string; facebook: string; tiktok: string; mapsEmbed: string }
type SiteProfile = { title: string; description: string; companyInfo: string; imageUrl: string; imageAlt: string; foundedYear: string }
type ApiOptions = Omit<RequestInit, 'body'> & { body?: unknown }

const errorMessage = (error: unknown) => error instanceof Error ? error.message : 'Request failed'

const api = async <T,>(path: string, opts: ApiOptions = {}): Promise<T> => {
  const res = await fetch(`/api/${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  })
  const contentType = res.headers.get('content-type') ?? ''
  const payload: unknown = contentType.includes('application/json')
    ? await res.json()
    : await res.text()

  if (!res.ok) {
    const message = typeof payload === 'object' && payload !== null && 'error' in payload
      ? String(payload.error)
      : `Endpoint /api/${path} tidak tersedia (HTTP ${res.status})`
    throw new Error(message)
  }

  if (!contentType.includes('application/json')) {
    throw new Error(`Respons dari /api/${path} bukan JSON`)
  }

  return payload as T
}

const formatRupiah = (n: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n || 0)

const MENU = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'produk', label: 'Produk', icon: Package },
  { key: 'visi', label: 'Visi & Misi', icon: Eye },
  { key: 'testimoni', label: 'Testimoni', icon: MessageSquareQuote },
  { key: 'pengaturan', label: 'Pengaturan Akun', icon: Settings },
]

const App = () => {
  const router = useRouter()
  const [active, setActive] = useState('dashboard')
  const [dark, setDark] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [profile, setProfile] = useState({ admin_name: 'Admin Cutella', admin_avatar_url: '' })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])
  useEffect(() => { api<typeof profile>('pengaturan').then(setProfile).catch(() => undefined) }, [])

  const handleLogout = async () => {
    const { error } = await getSupabaseClient().auth.signOut()
    if (error) return toast.error(error.message)
    toast.success('Logout berhasil')
    router.replace('/admin/login')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#3D2A18]">
      <div className="flex">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="fixed lg:sticky top-0 left-0 h-screen w-[300px] border-r border-[#E9DDC9] bg-[#FFFCF7] z-40 flex flex-col shadow-[12px_0_40px_-28px_rgba(61,42,24,0.3)]"
            >
              <div className="border-b border-[#E9DDC9] bg-[radial-gradient(circle_at_top_left,_#FFF1CC,_transparent_58%)] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#D7A93C] to-[#7A5331] text-lg font-bold text-white shadow-lg shadow-[#7A5331]/30">C</div>
                  <div>
                    <div className="font-bold text-base leading-tight">Cutella Presto</div>
                    <div className="text-xs text-muted-foreground">Admin Dashboard</div>
                  </div>
                </div>
              </div>
              <nav className="flex-1 space-y-2 overflow-y-auto p-4">
                <p className="px-4 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A27A42]">Menu utama</p>
                {MENU.map((item) => {
                  const Icon = item.icon
                  const isActive = active === item.key
                  return (
                    <button
                      key={item.key}
                      onClick={() => setActive(item.key)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                        isActive
                          ? 'bg-[#3D2A18] text-[#FFF9F2] shadow-md shadow-[#3D2A18]/20'
                          : 'text-[#6F5A44] hover:bg-[#FFF1D7] hover:text-[#3D2A18]'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </nav>
              <div className="p-5 border-t border-[#E9DDC9]">
                <div className="rounded-2xl border border-[#7A5331]/20 bg-gradient-to-br from-[#D7A93C] to-[#7A5331] p-5 text-white shadow-md shadow-[#7A5331]/20">
                  <Sparkles className="w-5 h-5 mb-2" />
                  <p className="text-xs font-semibold">Cutella Premium</p>
                  <p className="text-[11px] opacity-90 mt-0.5">Kelola konten dengan mudah</p>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 border-b border-[#E9DDC9]/80 bg-[#FFF9F2]/85 backdrop-blur-xl">
            <div className="flex h-20 items-center justify-between px-5 sm:px-6 lg:px-10">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
                  <Menu className="w-5 h-5" />
                </Button>
                <h1 className="hidden text-xl font-bold tracking-tight sm:block">
                  {MENU.find(m => m.key === active)?.label}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setDark(!dark)}>
                  {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger onClick={() => setActive('pengaturan')} className="flex items-center gap-3 rounded-lg py-1.5 pl-2 pr-3 hover:bg-muted transition-colors">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={profile.admin_avatar_url} />
                        <AvatarFallback>{profile.admin_name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="text-left hidden sm:block">
                        <div className="text-sm font-semibold leading-tight">{profile.admin_name}</div>
                      </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setActive('pengaturan')}><Settings className="w-4 h-4 mr-2" />Pengaturan</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => void handleLogout()}><LogOut className="w-4 h-4 mr-2" />Logout</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-6 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {active === 'dashboard' && <DashboardPage onNav={setActive} />}
                {active === 'produk' && <ProdukPage />}
                {active === 'visi' && <VisiMisiPage />}
                {active === 'testimoni' && <TestimoniPage />}
                {active === 'pengaturan' && <PengaturanPage onProfileChange={setProfile} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  )
}

const DashboardPage = ({ onNav }: { onNav: Dispatch<SetStateAction<string>> }) => {
  const [stats, setStats] = useState<Stats | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [s, p] = await Promise.all([api<Stats>('stats'), api<Product[]>('products')])
      setStats(s); setProducts(p)
    } catch (e) { toast.error(errorMessage(e)) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const cards = stats ? [
    { label: 'Total Produk', value: stats.total, icon: Package, color: 'from-amber-400 to-yellow-500' },
    { label: 'Best Seller', value: stats.bestSeller, icon: TrendingUp, color: 'from-orange-400 to-amber-500' },
  ] : []

  if (loading) return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{[1,2].map(i => <Skeleton key={i} className="h-32" />)}</div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Selamat Datang, Admin!</h2>
        <p className="text-muted-foreground mt-1">Berikut ringkasan aktivitas Cutella Presto hari ini.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="relative overflow-hidden border-[#E9DDC9] bg-white shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center mb-3 shadow-md`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-bold">{c.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Produk Terbaru</CardTitle>
          <Button variant="ghost" size="sm" onClick={() => onNav('produk')}>Kelola <ChevronRight className="w-4 h-4 ml-1" /></Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.slice(0, 4).map(p => (
              <div key={p.id} className="rounded-xl border border-border overflow-hidden bg-card hover:shadow-md transition-shadow">
                <div className="aspect-video bg-muted overflow-hidden">
                  {p.foto && <img src={p.foto} alt={p.nama} className="w-full h-full object-cover" />}
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-sm truncate flex-1">{p.nama}</p>
                    {p.bestSeller && <Star className="w-4 h-4 text-primary fill-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{formatRupiah(p.harga250)} / 250g</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const emptyProduct: Omit<Product, 'id' | 'createdAt'> = { nama: '', deskripsi: '', harga250: 0, harga500: 0, stok: 0, varian: '', badge: '', bestSeller: false, foto: '', tokopediaLink: '', status: 'Tersedia' }

const ProdukPage = () => {
  const [items, setItems] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [page, setPage] = useState(1)
  const perPage = 8

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(emptyProduct)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)

  const load = async () => {
    try { setItems(await api<Product[]>('products')) } catch (e) { toast.error(errorMessage(e)) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    let r = items
    if (search) r = r.filter(p => p.nama.toLowerCase().includes(search.toLowerCase()))
    if (filterStatus !== 'all') r = r.filter(p => p.status === filterStatus)
    if (sortBy === 'newest') r = [...r].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    if (sortBy === 'name') r = [...r].sort((a, b) => a.nama.localeCompare(b.nama))
    if (sortBy === 'price') r = [...r].sort((a, b) => b.harga250 - a.harga250)
    if (sortBy === 'stock') r = [...r].sort((a, b) => b.stok - a.stok)
    return r
  }, [items, search, filterStatus, sortBy])

  const paged = filtered.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))

  const openAdd = () => { setEditing(null); setForm(emptyProduct); setModalOpen(true) }
  const openEdit = (p: Product) => { setEditing(p); setForm({ ...p }); setModalOpen(true) }

  const handleSave = async () => {
    if (!form.nama.trim()) { toast.error('Nama produk wajib diisi'); return }
    try {
      if (editing) { await api(`products/${editing.id}`, { method: 'PUT', body: form }); toast.success('Produk diperbarui') }
      else { await api('products', { method: 'POST', body: form }); toast.success('Produk ditambahkan') }
      setModalOpen(false); load()
    } catch (e) { toast.error(errorMessage(e)) }
  }

  const handleDelete = async () => {
    try { await api(`products/${deleteId}`, { method: 'DELETE' }); toast.success('Produk dihapus'); setDeleteId(null); load() }
    catch (e) { toast.error(errorMessage(e)) }
  }

  const handleBestSellerToggle = async (product: Product, bestSeller: boolean) => {
    setItems(current => current.map(item => item.id === product.id ? { ...item, bestSeller } : item))
    try {
      await api(`products/${product.id}`, { method: 'PUT', body: { bestSeller } })
      toast.success(bestSeller ? 'Produk ditandai sebagai best seller' : 'Status best seller dihapus')
    } catch (e) {
      toast.error(errorMessage(e))
      load()
    }
  }

  const handleFileUpload = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm(prev => ({ ...prev, foto: typeof reader.result === 'string' ? reader.result : prev.foto }))
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Produk</h2>
          <p className="text-muted-foreground text-sm">Kelola semua produk Cutella Presto</p>
        </div>
        <Button onClick={openAdd} className="h-11 gap-2 rounded-xl border border-[#B8841B] bg-primary px-5 text-primary-foreground shadow-md shadow-primary/25 hover:bg-[#C79627]"><Plus className="w-4 h-4" />Tambah Produk</Button>
      </div>

      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardContent className="p-5">
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Cari produk..." value={search} onChange={e => setSearch(e.target.value)} className="border-[#DCC5A0] bg-[#FFFDF9] pl-9 focus-visible:border-[#A85A1B]" />
            </div>
            <Select value={filterStatus} onValueChange={value => value && setFilterStatus(value)}>
              <SelectTrigger className="w-full border-[#DCC5A0] bg-[#FFFDF9] md:w-40"><Filter className="w-4 h-4 mr-2" /><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="Tersedia">Tersedia</SelectItem>
                <SelectItem value="Habis">Habis</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={value => value && setSortBy(value)}>
              <SelectTrigger className="w-full border-[#DCC5A0] bg-[#FFFDF9] md:w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="name">Nama A-Z</SelectItem>
                <SelectItem value="price">Harga Tertinggi</SelectItem>
                <SelectItem value="stock">Stok Terbanyak</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="space-y-2">{[1,2,3,4].map(i => <Skeleton key={i} className="h-16" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Package className="w-12 h-12 mx-auto text-muted-foreground opacity-40" />
              <p className="mt-3 text-muted-foreground">Tidak ada produk ditemukan</p>
              <Button onClick={openAdd} variant="outline" className="mt-4">Tambah Produk Pertama</Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#DCC5A0] bg-[#F8EEDC] text-left text-xs uppercase text-[#6B431F]">
                      <th className="pb-3 pr-3 font-medium">Foto</th>
                      <th className="pb-3 pr-3 font-medium">Nama</th>
                      <th className="pb-3 pr-3 font-medium">250g</th>
                      <th className="pb-3 pr-3 font-medium">500g</th>
                      <th className="pb-3 pr-3 font-medium">Best</th>
                      <th className="pb-3 font-medium text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paged.map((p) => (
                      <tr key={p.id} className="border-b border-[#E9D9BF] hover:bg-[#FFF5E5] transition-colors">
                        <td className="py-3 pr-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                            {p.foto && <img src={p.foto} alt={p.nama} className="w-full h-full object-cover" />}
                          </div>
                        </td>
                        <td className="py-3 pr-3 font-medium max-w-[220px]"><div className="truncate">{p.nama}</div></td>
                        <td className="py-3 pr-3 whitespace-nowrap">{formatRupiah(p.harga250)}</td>
                        <td className="py-3 pr-3 whitespace-nowrap">{p.harga500 ? formatRupiah(p.harga500) : '-'}</td>
                        <td className="py-3 pr-3">
                          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium">
                            <Checkbox checked={p.bestSeller} onCheckedChange={checked => handleBestSellerToggle(p, checked)} aria-label={`Ubah status best seller ${p.nama}`} />
                            <span>{p.bestSeller ? 'Ya' : 'Tidak'}</span>
                          </label>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center justify-end gap-1">
                            <Button size="icon" variant="ghost" onClick={() => setDetailProduct(p)}><Info className="w-4 h-4" /></Button>
                            <Button size="icon" variant="ghost" onClick={() => openEdit(p)}><Edit3 className="w-4 h-4" /></Button>
                            <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => setDeleteId(p.id)}><Trash2 className="w-4 h-4" /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="text-xs text-muted-foreground">Menampilkan {(page-1)*perPage + 1}-{Math.min(page*perPage, filtered.length)} dari {filtered.length}</p>
                <div className="flex items-center gap-1">
                  <Button size="icon" variant="outline" disabled={page === 1} onClick={() => setPage(p => p-1)}><ChevronLeft className="w-4 h-4" /></Button>
                  <span className="text-sm px-3">{page} / {totalPages}</span>
                  <Button size="icon" variant="outline" disabled={page === totalPages} onClick={() => setPage(p => p+1)}><ChevronRight className="w-4 h-4" /></Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto border border-[#9A6A2D] !bg-[#FFFDF8] p-6 shadow-2xl opacity-100">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Produk' : 'Tambah Produk Baru'}</DialogTitle>
            <DialogDescription>Isi detail produk di bawah ini. Semua perubahan akan tersimpan ke database.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
            <div className="md:col-span-2">
              <Label>Foto Produk</Label>
              <div className="mt-2 flex items-center gap-4">
                <div className="w-24 h-24 rounded-xl bg-muted overflow-hidden border border-border flex items-center justify-center shrink-0">
                  {form.foto ? <img src={form.foto} alt="preview" className="w-full h-full object-cover" /> : <ImageIcon className="w-8 h-8 text-muted-foreground" />}
                </div>
                <div className="flex-1 space-y-2">
                  <label className="flex items-center justify-center gap-2 px-4 py-2 border border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 text-sm">
                    <Upload className="w-4 h-4" /> Upload Foto
                    <input type="file" accept="image/*" className="hidden" onChange={e => handleFileUpload(e.target.files?.[0])} />
                  </label>
                  <Input placeholder="Atau tempel URL gambar" value={form.foto || ''} onChange={e => setForm({ ...form, foto: e.target.value })} />
                </div>
              </div>
            </div>
            <div className="md:col-span-2"><Label>Nama Produk *</Label><Input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} className="mt-2" /></div>
            <div className="md:col-span-2"><Label>Deskripsi</Label><Textarea rows={3} value={form.deskripsi} onChange={e => setForm({ ...form, deskripsi: e.target.value })} className="mt-2" /></div>
            <div><Label>Harga 250g</Label><Input type="number" value={form.harga250} onChange={e => setForm({ ...form, harga250: Number(e.target.value) })} className="mt-2" /></div>
            <div><Label>Harga 500g (opsional)</Label><Input type="number" value={form.harga500} onChange={e => setForm({ ...form, harga500: Number(e.target.value) })} className="mt-2" /></div>
            <div className="md:col-span-2"><Label>Link Tokopedia</Label><Input value={form.tokopediaLink} onChange={e => setForm({ ...form, tokopediaLink: e.target.value })} placeholder="https://tokopedia.com/..." className="mt-2" /></div>
            <div className="md:col-span-2 flex items-center justify-between rounded-lg border border-border p-3">
              <div><Label>Best Seller</Label><p className="text-xs text-muted-foreground">Tampilkan sebagai produk unggulan</p></div>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
                <Checkbox checked={form.bestSeller} onCheckedChange={checked => setForm({ ...form, bestSeller: checked })} />
                <span>{form.bestSeller ? 'Ya' : 'Tidak'}</span>
              </label>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setForm(editing || emptyProduct)}><RotateCcw className="w-4 h-4 mr-2" />Reset</Button>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" />Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detailProduct} onOpenChange={() => setDetailProduct(null)}>
        <DialogContent className="max-w-lg">
          {detailProduct && (
            <>
              <DialogHeader><DialogTitle>{detailProduct.nama}</DialogTitle></DialogHeader>
              {detailProduct.foto && <img src={detailProduct.foto} alt="" className="w-full aspect-video object-cover rounded-lg" />}
              <p className="text-sm text-muted-foreground">{detailProduct.deskripsi}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Harga 250g:</span> {formatRupiah(detailProduct.harga250)}</div>
                <div><span className="text-muted-foreground">Harga 500g:</span> {detailProduct.harga500 ? formatRupiah(detailProduct.harga500) : '-'}</div>
              </div>
              {detailProduct.tokopediaLink && <a href={detailProduct.tokopediaLink} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center rounded-lg border border-border px-2.5 text-sm font-medium hover:bg-muted"><ExternalLink className="mr-2 h-4 w-4" />Lihat di Tokopedia</a>}
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
            <AlertDialogDescription>Apakah Anda yakin ingin menghapus produk ini? Tindakan ini tidak dapat dibatalkan.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Hapus</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

const DraggableList = <T extends { id: string },>({ items, onReorder, renderItem }: { items: T[]; onReorder: (items: T[]) => void; renderItem: (item: T, index: number) => ReactNode }) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null)
  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div
          key={item.id}
          draggable
          onDragStart={() => setDragIdx(idx)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragIdx === null || dragIdx === idx) return
            const next = [...items]
            const [moved] = next.splice(dragIdx, 1)
            next.splice(idx, 0, moved)
            onReorder(next)
            setDragIdx(null)
          }}
          className={`flex items-start gap-3 p-3 border border-border rounded-lg bg-card hover:border-primary/40 transition-colors ${dragIdx === idx ? 'opacity-50' : ''}`}
        >
          <GripVertical className="w-5 h-5 text-muted-foreground mt-0.5 cursor-grab active:cursor-grabbing shrink-0" />
          <div className="flex-1 min-w-0">{renderItem(item, idx)}</div>
        </div>
      ))}
    </div>
  )
}

const VisiMisiPage = () => {
  const [visi, setVisi] = useState('')
  const [misi, setMisi] = useState<Misi[]>([])
  const [loading, setLoading] = useState(true)
  const [newMisi, setNewMisi] = useState('')

  const load = async () => {
    try { const v = await api<{ isi?: string }>('visi'); const m = await api<Misi[]>('misi'); setVisi(v.isi || ''); setMisi(m) }
    catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  const saveVisi = async () => { try { await api('visi', { method: 'PUT', body: { isi: visi } }); toast.success('Visi tersimpan') } catch (e) { toast.error(errorMessage(e)) } }
  const addMisi = async () => {
    if (!newMisi.trim()) return
    try { await api('misi', { method: 'POST', body: { isi: newMisi } }); setNewMisi(''); toast.success('Misi ditambahkan'); load() } catch (e) { toast.error(errorMessage(e)) }
  }
  const updateMisi = async (id: string, isi: string) => { try { await api(`misi/${id}`, { method: 'PUT', body: { isi } }); toast.success('Misi diperbarui') } catch (e) { toast.error(errorMessage(e)) } }
  const deleteMisi = async (id: string) => { try { await api(`misi/${id}`, { method: 'DELETE' }); toast.success('Misi dihapus'); load() } catch (e) { toast.error(errorMessage(e)) } }
  const reorderMisi = async (next: Misi[]) => {
    setMisi(next)
    try { await api('misi/reorder', { method: 'POST', body: { ids: next.map(m => m.id) } }); toast.success('Urutan diperbarui') } catch (e) { toast.error(errorMessage(e)) }
  }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6 max-w-4xl">
      <div><h2 className="text-2xl font-bold">Visi & Misi</h2><p className="text-muted-foreground text-sm">Kelola visi dan misi perusahaan</p></div>
      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardHeader><CardTitle className="text-base">Visi</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <Textarea rows={4} value={visi} onChange={e => setVisi(e.target.value)} placeholder="Tulis visi perusahaan..." />
          <Button onClick={saveVisi} className="gap-2"><Save className="w-4 h-4" />Simpan Visi</Button>
        </CardContent>
      </Card>
      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardHeader><CardTitle className="text-base">Misi</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input value={newMisi} onChange={e => setNewMisi(e.target.value)} placeholder="Tulis poin misi baru..." onKeyDown={e => e.key === 'Enter' && addMisi()} />
            <Button onClick={addMisi}><Plus className="w-4 h-4 mr-1" />Tambah</Button>
          </div>
          {misi.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">Belum ada misi. Tambahkan poin misi pertama.</p>
          ) : (
            <DraggableList items={misi} onReorder={reorderMisi} renderItem={(m) => (
              <div className="flex items-center gap-2">
                <Input defaultValue={m.isi} onBlur={e => e.target.value !== m.isi && updateMisi(m.id, e.target.value)} className="flex-1 border-0 bg-transparent focus-visible:ring-1" />
                <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteMisi(m.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            )} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

const PerjalananPage = () => {
  const [items, setItems] = useState<Timeline[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Timeline | null>(null)
  const [form, setForm] = useState({ tahun: '', judul: '', deskripsi: '' })

  const load = async () => { try { setItems(await api<Timeline[]>('timeline')) } catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); setForm({ tahun: '', judul: '', deskripsi: '' }); setModalOpen(true) }
  const openEdit = (t: Timeline) => { setEditing(t); setForm({ tahun: t.tahun, judul: t.judul, deskripsi: t.deskripsi }); setModalOpen(true) }
  const save = async () => {
    if (!form.tahun || !form.judul) { toast.error('Tahun dan judul wajib'); return }
    try {
      if (editing) await api(`timeline/${editing.id}`, { method: 'PUT', body: form })
      else await api('timeline', { method: 'POST', body: form })
      toast.success('Tersimpan'); setModalOpen(false); load()
    } catch (e) { toast.error(errorMessage(e)) }
  }
  const del = async (id: string) => { if (!confirm('Hapus timeline ini?')) return; try { await api(`timeline/${id}`, { method: 'DELETE' }); toast.success('Dihapus'); load() } catch (e) { toast.error(errorMessage(e)) } }
  const reorder = async (next: Timeline[]) => { setItems(next); try { await api('timeline/reorder', { method: 'POST', body: { ids: next.map(t => t.id) } }); toast.success('Urutan diperbarui') } catch (e) { toast.error(errorMessage(e)) } }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-bold">Perjalanan Kami</h2><p className="text-muted-foreground text-sm">Kelola timeline perjalanan Cutella</p></div>
        <Button onClick={openAdd} className="rounded-xl px-5 shadow-sm"><Plus className="w-4 h-4 mr-2" />Tambah</Button>
      </div>
      <Card>
        <CardContent className="p-6">
          {items.length === 0 ? (
            <p className="text-center py-12 text-muted-foreground">Belum ada timeline</p>
          ) : (
            <DraggableList items={items} onReorder={reorder} renderItem={(t) => (
              <div className="flex items-start gap-4">
                <div className="w-16 shrink-0 text-primary font-bold text-lg">{t.tahun}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">{t.judul}</div>
                  <div className="text-sm text-muted-foreground">{t.deskripsi}</div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => openEdit(t)}><Edit3 className="w-4 h-4" /></Button>
                <Button size="icon" variant="ghost" className="text-destructive" onClick={() => del(t.id)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            )} />
          )}
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Edit Timeline' : 'Tambah Timeline'}</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Tahun</Label><Input value={form.tahun} onChange={e => setForm({ ...form, tahun: e.target.value })} className="mt-2" /></div>
            <div><Label>Judul</Label><Input value={form.judul} onChange={e => setForm({ ...form, judul: e.target.value })} className="mt-2" /></div>
            <div><Label>Deskripsi</Label><Textarea rows={3} value={form.deskripsi} onChange={e => setForm({ ...form, deskripsi: e.target.value })} className="mt-2" /></div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={save}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const GaleriPage = () => {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [dragOver, setDragOver] = useState(false)

  const load = async () => { try { setItems(await api<GalleryItem[]>('galeri')) } catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const uploadFiles = async (files: File[]) => {
    let count = 0
    for (const f of files) {
      if (!f.type.startsWith('image/')) continue
      const dataUrl = await new Promise<string>((resolve, reject) => { const r = new FileReader(); r.onload = () => typeof r.result === 'string' ? resolve(r.result) : reject(new Error('File tidak dapat dibaca')); r.onerror = () => reject(new Error('File tidak dapat dibaca')); r.readAsDataURL(f) })
      await api('galeri', { method: 'POST', body: { gambar: dataUrl, caption: '' } })
      count++
    }
    if (count > 0) toast.success(`${count} gambar diupload`)
    load()
  }

  const del = async (id: string) => { try { await api(`galeri/${id}`, { method: 'DELETE' }); toast.success('Dihapus'); load() } catch (e) { toast.error(errorMessage(e)) } }
  const updateCaption = async (id: string, caption: string) => { try { await api(`galeri/${id}`, { method: 'PUT', body: { caption } }); toast.success('Caption diperbarui') } catch (e) { toast.error(errorMessage(e)) } }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl font-bold">Galeri</h2><p className="text-muted-foreground text-sm">Upload dan kelola foto galeri</p></div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); uploadFiles(Array.from(e.dataTransfer.files)) }}
        className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${dragOver ? 'border-primary bg-primary/5' : 'border-border'}`}
      >
        <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
        <p className="font-medium">Drag & drop gambar di sini</p>
        <p className="text-sm text-muted-foreground">atau</p>
        <label className="inline-block mt-2">
          <span className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium cursor-pointer inline-block">Pilih File</span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={e => uploadFiles(Array.from(e.target.files ?? []))} />
        </label>
      </div>

      {items.length === 0 ? (
        <p className="text-center py-12 text-muted-foreground">Belum ada gambar</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(g => (
            <motion.div key={g.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="group relative rounded-xl overflow-hidden border border-border bg-card">
              <div className="aspect-square overflow-hidden bg-muted"><img src={g.gambar} alt={g.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform" /></div>
              <div className="p-3 space-y-2">
                <Input defaultValue={g.caption} placeholder="Beri caption..." onBlur={e => e.target.value !== g.caption && updateCaption(g.id, e.target.value)} className="text-sm h-8" />
                <Button size="sm" variant="ghost" className="w-full text-destructive" onClick={() => del(g.id)}><Trash2 className="w-3.5 h-3.5 mr-1" />Hapus</Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

const TestimoniPage = () => {
  const [items, setItems] = useState<Testimonial[]>([])
  useEffect(() => {
    console.log(items)
  }, [items])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Testimonial | null>(null)
  const [form, setForm] = useState({ nama: '', kota: '', rating: 5, isi: '', foto: '', aktif: true })

  const load = async () => { try { setItems(await api<Testimonial[]>('testimoni')) } catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); setForm({ nama: '', kota: '', rating: 5, isi: '', foto: '', aktif: true }); setModalOpen(true) }
  const openEdit = (t: Testimonial) => { setEditing(t); setForm({ ...t }); setModalOpen(true) }
  const save = async () => {
    try {
      if (editing) await api(`testimoni/${editing.id}`, { method: 'PUT', body: form })
      else await api('testimoni', { method: 'POST', body: form })
      toast.success('Tersimpan'); setModalOpen(false); load()
    } catch (e) { toast.error(errorMessage(e)) }
  }
  const del = async (id: string) => { if (!confirm('Hapus testimoni?')) return; try { await api(`testimoni/${id}`, { method: 'DELETE' }); toast.success('Dihapus'); load() } catch (e) { toast.error(errorMessage(e)) } }
  const toggleAktif = async (t: Testimonial) => { try { await api(`testimoni/${t.id}`, { method: 'PUT', body: { aktif: !t.aktif } }); load() } catch (e) { toast.error(errorMessage(e)) } }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-bold">Testimoni</h2><p className="text-muted-foreground text-sm">Kelola testimoni pelanggan</p></div>
        <Button onClick={openAdd} className="rounded-xl px-5 shadow-sm"><Plus className="w-4 h-4 mr-2" />Tambah</Button>
      </div>
      {items.length === 0 ? (
        <p className="text-center py-12 text-muted-foreground">Belum ada testimoni</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(t => (
            <Card key={t.id} className={`border-[#E9DDC9] bg-white shadow-sm ${t.aktif ? '' : 'opacity-60'}`}>
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center gap-3">
                  <Avatar><AvatarImage src={t.foto} /><AvatarFallback>{t.nama[0]}</AvatarFallback></Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{t.nama}</div>
                    <div className="text-xs text-muted-foreground">{t.kota}</div>
                  </div>
                  <Switch checked={t.aktif} onCheckedChange={() => toggleAktif(t)} />
                </div>
                <div className="flex gap-1">
  {[1,2,3,4,5].map((i) => (
    <Star
      key={i}
      fill={i <= t.rating ? "#EAB308" : "none"}
      stroke={i <= t.rating ? "#EAB308" : "#9CA3AF"}
      className="w-5 h-5"
    />
  ))}
</div>
                <p className="text-sm text-muted-foreground">&ldquo;{t.isi}&rdquo;</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 border-[#E9DDC9] bg-[#FFF8EC]" onClick={() => openEdit(t)}><Edit3 className="w-3.5 h-3.5 mr-1" />Edit</Button>
                  <Button size="sm" variant="outline" className="border-[#F3C8C8] text-destructive" onClick={() => del(t.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Edit' : 'Tambah'} Testimoni</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Nama</Label><Input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} className="mt-2" /></div>
            <div><Label>Kota</Label><Input value={form.kota} onChange={e => setForm({ ...form, kota: e.target.value })} className="mt-2" /></div>
            <div><Label>Rating (1-5)</Label>
            <div className="flex gap-2 mt-2">
  {[1,2,3,4,5].map((i) => (
    <Star
      key={i}
      onClick={() => {
        console.log("klik", i)
        setForm((prev) => ({ ...prev, rating: i }))
      }}
      className={`h-8 w-8 cursor-pointer transition ${
        i <= form.rating
          ? "fill-yellow-500 text-yellow-500"
          : "text-gray-400 hover:text-yellow-400"
      }`}
    />
  ))}
</div>
            </div>
            <div><Label>Isi Testimoni</Label><Textarea rows={3} value={form.isi} onChange={e => setForm({ ...form, isi: e.target.value })} className="mt-2" /></div>

          </div>
          <DialogFooter><Button variant="ghost" onClick={() => setModalOpen(false)}>Batal</Button><Button onClick={save}>Simpan</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const FAQPage = () => {
  const [items, setItems] = useState<Faq[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Faq | null>(null)
  const [form, setForm] = useState({ pertanyaan: '', jawaban: '' })

  const load = async () => { try { setItems(await api<Faq[]>('faq')) } catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const openAdd = () => { setEditing(null); setForm({ pertanyaan: '', jawaban: '' }); setModalOpen(true) }
  const openEdit = (f: Faq) => { setEditing(f); setForm({ pertanyaan: f.pertanyaan, jawaban: f.jawaban }); setModalOpen(true) }
  const save = async () => {
    try {
      if (editing) await api(`faq/${editing.id}`, { method: 'PUT', body: form })
      else await api('faq', { method: 'POST', body: form })
      toast.success('Tersimpan'); setModalOpen(false); load()
    } catch (e) { toast.error(errorMessage(e)) }
  }
  const del = async (id: string) => { if (!confirm('Hapus FAQ?')) return; try { await api(`faq/${id}`, { method: 'DELETE' }); toast.success('Dihapus'); load() } catch (e) { toast.error(errorMessage(e)) } }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h2 className="text-2xl font-bold">FAQ</h2><p className="text-muted-foreground text-sm">Kelola pertanyaan yang sering ditanyakan</p></div>
        <Button onClick={openAdd}><Plus className="w-4 h-4 mr-2" />Tambah</Button>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? <p className="text-center py-12 text-muted-foreground">Belum ada FAQ</p> :
          items.map(f => (
            <Card key={f.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold mb-1">{f.pertanyaan}</div>
                    <p className="text-sm text-muted-foreground">{f.jawaban}</p>
                  </div>
                  <Button size="icon" variant="ghost" onClick={() => openEdit(f)}><Edit3 className="w-4 h-4" /></Button>
                  <Button size="icon" variant="ghost" className="text-destructive" onClick={() => del(f.id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))
        }
      </div>
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Edit' : 'Tambah'} FAQ</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label>Pertanyaan</Label><Input value={form.pertanyaan} onChange={e => setForm({ ...form, pertanyaan: e.target.value })} className="mt-2" /></div>
            <div><Label>Jawaban</Label><Textarea rows={4} value={form.jawaban} onChange={e => setForm({ ...form, jawaban: e.target.value })} className="mt-2" /></div>
          </div>
          <DialogFooter><Button variant="ghost" onClick={() => setModalOpen(false)}>Batal</Button><Button onClick={save}>Simpan</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const KontakPage = () => {
  const [form, setForm] = useState({ alamat: '', whatsapp: '', email: '', instagram: '', facebook: '', tiktok: '', mapsEmbed: '' })
  const [loading, setLoading] = useState(true)

  const load = async () => { try { const d = await api<Partial<Contact>>('kontak'); setForm(prev => ({ ...prev, ...d })) } catch (e) { toast.error(errorMessage(e)) } finally { setLoading(false) } }
  useEffect(() => { load() }, [])

  const save = async () => { try { await api('kontak', { method: 'PUT', body: form }); toast.success('Kontak tersimpan, otomatis muncul di website') } catch (e) { toast.error(errorMessage(e)) } }

  if (loading) return <Skeleton className="h-96" />

  return (
    <div className="space-y-6 max-w-3xl">
      <div><h2 className="text-2xl font-bold">Kontak</h2><p className="text-muted-foreground text-sm">Informasi ini akan tampil di website utama</p></div>
      <Card>
        <CardContent className="p-6 space-y-4">
          <div><Label>Alamat</Label><Textarea rows={2} value={form.alamat || ''} onChange={e => setForm({ ...form, alamat: e.target.value })} className="mt-2" /></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><Label>WhatsApp</Label><Input value={form.whatsapp || ''} onChange={e => setForm({ ...form, whatsapp: e.target.value })} className="mt-2" /></div>
            <div><Label>Email</Label><Input value={form.email || ''} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-2" /></div>
            <div><Label>Instagram</Label><Input value={form.instagram || ''} onChange={e => setForm({ ...form, instagram: e.target.value })} className="mt-2" /></div>
            <div><Label>Facebook</Label><Input value={form.facebook || ''} onChange={e => setForm({ ...form, facebook: e.target.value })} className="mt-2" /></div>
            <div><Label>TikTok</Label><Input value={form.tiktok || ''} onChange={e => setForm({ ...form, tiktok: e.target.value })} className="mt-2" /></div>
          </div>
          <div><Label>Google Maps Embed URL</Label><Textarea rows={3} value={form.mapsEmbed || ''} onChange={e => setForm({ ...form, mapsEmbed: e.target.value })} className="mt-2" /></div>
          {form.mapsEmbed && <div className="rounded-lg overflow-hidden border border-border aspect-video"><iframe src={form.mapsEmbed} className="w-full h-full" title="map" /></div>}
          <Button onClick={save} className="gap-2"><Save className="w-4 h-4" />Simpan Perubahan</Button>
        </CardContent>
      </Card>
    </div>
  )
}

const ProfilePage = () => {
  const [form, setForm] = useState<SiteProfile>({ title: '', description: '', companyInfo: '', imageUrl: '', imageAlt: '', foundedYear: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api<SiteProfile>('profile')
      .then(setForm)
      .catch(error => toast.error(errorMessage(error)))
      .finally(() => setLoading(false))
  }, [])

  const update = <K extends keyof SiteProfile>(field: K, value: SiteProfile[K]) => setForm(current => ({ ...current, [field]: value }))

  const save = async () => {
    if (!form.title.trim() || !form.description.trim() || !form.companyInfo.trim()) {
      toast.error('Judul, deskripsi, dan informasi perusahaan wajib diisi')
      return
    }
    setSaving(true)
    try {
      const saved = await api<SiteProfile>('profile', { method: 'PUT', body: form })
      setForm(saved)
      toast.success('Profile website berhasil disimpan')
    } catch (error) { toast.error(errorMessage(error)) }
    finally { setSaving(false) }
  }

  if (loading) return <div className="max-w-3xl space-y-5"><Skeleton className="h-9 w-56" /><Skeleton className="h-96 w-full" /></div>

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div><h2 className="text-2xl font-bold">Profile Website</h2><p className="mt-1 text-sm text-muted-foreground">Konten ini tampil pada bagian Tentang di website publik.</p></div>
      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardContent className="space-y-5 p-6 sm:p-8">
          <div><Label htmlFor="profile-title">Judul profile</Label><Input id="profile-title" value={form.title} onChange={event => update('title', event.target.value)} className="mt-2 border-[#DCC5A0]" /></div>
          <div><Label htmlFor="profile-description">Deskripsi</Label><Textarea id="profile-description" rows={5} value={form.description} onChange={event => update('description', event.target.value)} className="mt-2 border-[#DCC5A0]" /></div>
          <div><Label htmlFor="profile-company-info">Informasi perusahaan</Label><Textarea id="profile-company-info" rows={5} value={form.companyInfo} onChange={event => update('companyInfo', event.target.value)} className="mt-2 border-[#DCC5A0]" /></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><Label htmlFor="profile-year">Tahun berdiri</Label><Input id="profile-year" inputMode="numeric" value={form.foundedYear} onChange={event => update('foundedYear', event.target.value)} className="mt-2 border-[#DCC5A0]" /></div>
            <div><Label htmlFor="profile-image-alt">Deskripsi foto</Label><Input id="profile-image-alt" value={form.imageAlt} onChange={event => update('imageAlt', event.target.value)} placeholder="Contoh: Pemilik Cutella Presto" className="mt-2 border-[#DCC5A0]" /></div>
          </div>
          <div><Label htmlFor="profile-image-url">URL foto profile</Label><Input id="profile-image-url" type="url" value={form.imageUrl} onChange={event => update('imageUrl', event.target.value)} placeholder="https://... atau /nama-file.jpg" className="mt-2 border-[#DCC5A0]" /><p className="mt-2 text-xs text-muted-foreground">Gunakan URL gambar yang sudah tersedia di storage atau folder public.</p></div>
          <Button onClick={() => void save()} disabled={saving} className="gap-2"><Save className="h-4 w-4" />{saving ? 'Menyimpan...' : 'Simpan Profile'}</Button>
        </CardContent>
      </Card>
    </div>
  )
}

const PengaturanPage = ({ onProfileChange }: { onProfileChange: Dispatch<SetStateAction<{ admin_name: string; admin_avatar_url: string }>> }) => {
  const [form, setForm] = useState({ admin_name: 'Admin Cutella', admin_username: 'admin', admin_avatar_url: '', current_password: '', new_password: '', confirm_password: '' })
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    api<Partial<typeof form>>('pengaturan')
      .then(data => setForm(current => ({ ...current, ...data })))
      .catch(error => toast.error(errorMessage(error)))
  }, [])

  const save = async () => {
    try {
      const saved = await api<{ admin_name: string; admin_username: string; admin_avatar_url: string }>('pengaturan', { method: 'PUT', body: form })
      onProfileChange({ admin_name: saved.admin_name, admin_avatar_url: saved.admin_avatar_url })
      setForm(current => ({ ...current, current_password: '', new_password: '', confirm_password: '' }))
      toast.success('Pengaturan tersimpan')
    } catch (error) { toast.error(errorMessage(error)) }
  }

  const chooseAvatar = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Pilih file gambar'); return }
    if (file.size > 2 * 1024 * 1024) { toast.error('Ukuran foto maksimal 2 MB'); return }
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      if (typeof dataUrl === 'string') setForm(current => ({ ...current, admin_avatar_url: dataUrl }))
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div><h2 className="text-2xl font-bold">Pengaturan Akun</h2><p className="text-muted-foreground text-sm">Kelola profil akun admin</p></div>
      <Card className="border-[#E9DDC9] bg-white shadow-sm">
        <CardContent className="max-w-3xl space-y-5 p-8">
          <div className="flex items-center gap-5">
            <Avatar className="h-24 w-24"><AvatarImage src={form.admin_avatar_url} /><AvatarFallback>{form.admin_name.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
            <div><div className="text-lg font-semibold">{form.admin_name}</div></div>
          </div>
          <div><Label>Foto Profil</Label><label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#DCC5A0] bg-[#FFFDF9] px-4 py-3 text-sm font-medium hover:bg-[#FFF5E5]"><Upload className="h-4 w-4" />Pilih File Foto<input type="file" accept="image/*" className="hidden" onChange={event => chooseAvatar(event.target.files?.[0])} /></label></div>
          <div><Label>Nama</Label><Input value={form.admin_name} onChange={event => setForm({ ...form, admin_name: event.target.value })} className="mt-2 border-[#DCC5A0]" /></div>
          <div><Label>Username untuk Login</Label><Input value={form.admin_username} onChange={event => setForm({ ...form, admin_username: event.target.value })} className="mt-2 border-[#DCC5A0]" /></div>
          <div className="space-y-4 rounded-xl border border-[#E9DDC9] bg-[#FFFDF9] p-4"><div className="font-semibold">Ubah Password</div>
            {[['Password Lama', 'current_password', 'Masukkan password lama'], ['Password Baru', 'new_password', 'Minimal 6 karakter'], ['Konfirmasi Password Baru', 'confirm_password', 'Ulangi password baru']].map(([label, field, placeholder]) => <div key={field}><Label>{label}</Label><div className="relative mt-2"><Input type={showPassword ? 'text' : 'password'} value={form[field as keyof typeof form]} onChange={event => setForm({ ...form, [field]: event.target.value })} placeholder={placeholder} className="border-[#DCC5A0] pr-10" /><Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button></div></div>)}</div>
          <Button onClick={save} className="bg-primary text-primary-foreground">Simpan Perubahan</Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
