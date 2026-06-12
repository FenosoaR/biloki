import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({client}) {

    const { data, setData, put, processing, errors } = useForm({
        firstname: client.firstname || '',
        lastname: client.lastname || '',
        email: client.email || '',
        phone : client.phone || ''
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('clients.update', client.id));
    };
    return (
        <AuthenticatedLayout>
            <Head title="Créer client" />

            <div className="container py-4">

                <h2 className="fw-bold mb-4">Modifier un client</h2>

                <div className="card shadow-sm border-0">
                    <div className="card-body">

                        <form onSubmit={submit} className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Prénom</label>
                                <input className="form-control"
                                    value={data.firstname}
                                    onChange={(e) => setData('firstname', e.target.value)}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Nom</label>
                                <input className="form-control"
                                    value={data.lastname}
                                    onChange={(e) => setData('lastname', e.target.value)}
                                />
                            </div>

                            <div className="col-12">
                                <label className="form-label">Email</label>
                                <input type="email"
                                    className="form-control"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                            </div>

                            <div>
                        <label>Téléphone</label>
                        <input
                            className="w-full border p-2"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                        />
                        {errors.phone && (
                            <div className="text-red-500">{errors.phone}</div>
                        )}
                    </div>

                            <div className="col-12 d-flex justify-content-between mt-3">

                                <Link
                                    href={route('clients.index')}
                                    className="btn btn-secondary"
                                >
                                    Retour
                                </Link>

                                <button className="btn btn-success" disabled={processing}>
                                    Enregistrer
                                </button>

                            </div>

                        </form>

                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}