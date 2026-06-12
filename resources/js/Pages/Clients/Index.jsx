import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ clients }) {

    const destroy = (id) => {
        if (confirm("Supprimer ce client ?")) {
            router.delete(route('clients.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Clients" />

            <div className="container-fluid py-4">

                <div className="d-flex justify-content-between mb-4">
                    <div>
                        <h2 className="fw-bold mb-0">Clients</h2>
                        <small className="text-muted">Gestion des clients</small>
                    </div>

                    <Link
                        href={route('clients.create')}
                        className="btn btn-success shadow-sm"
                    >
                        + Ajouter client
                    </Link>
                </div>

                <div className="card border-0 shadow-sm">
                    <div className="card-body">

                        <table className="table align-middle">

                            <thead className="table-light">
                                <tr>
                                    <th>Prénom</th>
                                    <th>Nom</th>
                                    <th>Email</th>
                                    <th>Téléphone</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {clients.map((c) => (
                                    <tr key={c.id}>
                                        <td>{c.firstname}</td>
                                        <td>{c.lastname}</td>
                                        <td>{c.email}</td>
                                        <td>{c.phone}</td>
                                        <td className="text-end">

                                            <Link
                                                href={route('clients.edit', c.id)}
                                                className="btn btn-sm btn-outline-primary me-2"
                                            >
                                                Modifier
                                            </Link>

                                            <button
                                                onClick={() => destroy(c.id)}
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
        </AuthenticatedLayout>
    );
}