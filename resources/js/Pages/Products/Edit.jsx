import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({product}) {

    const { data, setData, put, processing, errors } = useForm({
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        stock: product.stock || ''
    });


    const submit = (e) => {
        e.preventDefault();
        put(route('products.update' , product.id));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Créer produit" />

            <div className="container py-4">

                <h2 className="fw-bold mb-4">Modifier un produit</h2>

                <div className="card shadow-sm border-0">
                    <div className="card-body">

                        <form onSubmit={submit} className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Nom</label>
                                <input
                                    className="form-control"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                                {errors.name && <small className="text-danger">{errors.name}</small>}
                            </div>

                            <div className="col-12">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-control"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Prix</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={data.price}
                                    onChange={(e) => setData('price', e.target.value)}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Stock</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={data.stock}
                                    onChange={(e) => setData('stock', e.target.value)}
                                />
                            </div>

                            <div className="col-12 d-flex justify-content-between mt-3">

                                <Link
                                    href={route('products.index')}
                                    className="btn btn-secondary"
                                >
                                    Retour
                                </Link>

                                <button
                                    disabled={processing}
                                    className="btn btn-success"
                                >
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