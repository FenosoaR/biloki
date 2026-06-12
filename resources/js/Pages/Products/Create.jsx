import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create() {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        stock: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('products.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Créer produit" />

            <div className="p-6 max-w-xl mx-auto">
                <h1 className="text-2xl font-bold mb-4">Créer un produit</h1>

                <form onSubmit={submit} className="space-y-4">

                    <div>
                        <label>Nom</label>
                        <input
                            type="text"
                            className="w-full border p-2"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                        {errors.name && <div className="text-red-500">{errors.name}</div>}
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            className="w-full border p-2"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Prix</label>
                        <input
                            type="number"
                            className="w-full border p-2"
                            value={data.price}
                            onChange={(e) => setData('price', e.target.value)}
                        />
                        {errors.price && <div className="text-red-500">{errors.price}</div>}
                    </div>

                    <div>
                        <label>Stock</label>
                        <input
                            type="number"
                            className="w-full border p-2"
                            value={data.stock}
                            onChange={(e) => setData('stock', e.target.value)}
                        />
                        {errors.stock && <div className="text-red-500">{errors.stock}</div>}
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-green-600 text-black px-4 py-2 rounded"
                        >
                            Enregistrer
                        </button>

                        <Link
                            href={route('products.index')}
                            className="bg-gray-400 text-black px-4 py-2 rounded"
                        >
                            Retour
                        </Link>
                    </div>

                </form>
            </div>
        </AuthenticatedLayout>
    );
}