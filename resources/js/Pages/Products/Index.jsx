import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ products }) {

    const destroy = (id) => {
        if (confirm("Supprimer ce produit ?")) {
            router.delete(route('products.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Produits" />

            <div className="container-fluid py-4">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-0">Produits</h2>
                        <small className="text-muted">Gestion des produits</small>
                    </div>

                    <Link
                        href={route('products.create')}
                        className="btn btn-primary shadow-sm"
                    >
                        + Ajouter produit
                    </Link>
                </div>

                {/* Table */}
                <div className="card border-0 shadow-sm">
                    <div className="card-body">

                        <div className="table-responsive">
                            <table className="table align-middle">

                                <thead className="table-light">
                                    <tr>
                                        <th>Nom</th>
                                        <th>Description</th>
                                        <th>Prix</th>
                                        <th>Stock</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((p) => (
                                        <tr key={p.id}>
                                            <td className="fw-semibold">{p.name}</td>
                                            <td className="text-muted">
                                                {p.description?.slice(0, 40)}
                                            </td>
                                            <td>{p.price} €</td>
                                            <td>
                                                <span className="badge bg-info text-dark">
                                                    {p.stock}
                                                </span>
                                            </td>
                                            <td className="text-end">

                                                <Link
                                                    href={route('products.edit', p.id)}
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                >
                                                    Modifier
                                                </Link>

                                                <button
                                                    onClick={() => destroy(p.id)}
                                                    className="btn btn-sm btn-outline-danger"
                                                >
                                                    Supprimer
                                                </button>

                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}