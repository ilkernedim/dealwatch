import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import AddItemForm from "@/components/AddItemForm";
import ItemCard from "@/components/ItemCard";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const items = await db.trackedItem.findMany({
    where: { userId: session.user.id as string },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mx-auto p-6 text-black">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Takip Listem</h2>
        <div className="text-sm text-gray-500">{session.user?.email}</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-500">Henüz ürün eklemedin.</p>
          ) : (
            items.map(item => <ItemCard key={item.id} item={item} />)
          )}
        </div>
        <div>
          <AddItemForm />
        </div>
      </div>
    </div>
  );
}