import { prisma } from "@/lib/prisma";

export default async function Home() {
  const users = await prisma.user.findMany();

  return (
    <section className="p-4">
      <h1 className="text-2xl font-bold mb-6">Usuarios</h1>
      <div className="overflow-hidden rounded-xl border">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 text-sm uppercase text-gray-500">
              <th className="px-6 py-4 font-semibold">Nombre</th>
              <th className="px-6 py-4 font-semibold">Edad</th>
              <th className="px-6 py-4 font-semibold">País</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr
                key={user.id}
                className="border-t transition-colors hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium">{user.name}</td>
                <td className="px-6 py-4">{user.age}</td>
                <td className="px-6 py-4">{user.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
