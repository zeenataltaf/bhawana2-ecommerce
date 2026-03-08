import Link from "next/link"

export default function Navbar() {
 return (

<nav className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20">

<div className="container mx-auto flex justify-between p-4">

<h1 className="text-xl font-bold">
GlamWear
</h1>

<div className="flex gap-6">

<Link href="/">Home</Link>
<Link href="/products">Products</Link>
<Link href="/cart">Cart</Link>
<Link href="/admin/login">Admin</Link>

</div>

</div>

</nav>

 )
}