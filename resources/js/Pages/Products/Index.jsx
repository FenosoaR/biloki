import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ products }) {

    const deleteProduct = (id) => {
        if (confirm("Voulez-vous vraiment supprimer ce produit ?")) {
            router.delete(route('products.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Produits" />

            <div className="p-6">
                <div className="flex justify-between mb-4">
                    <h1 className="text-2xl font-bold">Liste des produits</h1>

                    <Link
                        href={route('products.create')}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        + Ajouter
                    </Link>
                </div>

                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2 border">Nom</th>
                            <th className="p-2 border">Prix</th>
                            <th className="p-2 border">Stock</th>
                            <th className="p-2 border">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="p-2 border">{product.name}</td>
                                <td className="p-2 border">{product.price}</td>
                                <td className="p-2 border">{product.stock}</td>
                                <td className="p-2 border space-x-2">
                                    <Link
                                        href={route('products.edit', product.id)}
                                        className="text-blue-600"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => deleteProduct(product.id)}
                                        className="text-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}