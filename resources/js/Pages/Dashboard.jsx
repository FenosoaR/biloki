import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({
    totalClients,
    totalProducts,
    totalStock
}) {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="container-fluid py-4">

                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h1 className="fw-bold mb-0">Dashboard</h1>
                        <small className="text-muted">
                            Gestion de votre application
                        </small>
                    </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="mb-4 d-flex gap-3 flex-wrap">

                    <Link
                        href={route('products.index')}
                        className="btn btn-primary btn-lg shadow-sm d-flex align-items-center gap-2"
                    >
                        📦 Gérer les produits
                    </Link>

                    <Link
                        href={route('clients.index')}
                        className="btn btn-success btn-lg shadow-sm d-flex align-items-center gap-2"
                    >
                        👤 Gérer les clients
                    </Link>

                </div>

                {/* STATS CARDS */}
                <div className="row g-4">

                    {/* Clients */}
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm dashboard-card">
                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>
                                    <p className="text-muted mb-1">Clients</p>
                                    <h2 className="fw-bold">{totalClients}</h2>
                                </div>

                                <div className="icon-box bg-primary text-white">
                                    👤
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Produits */}
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm dashboard-card">
                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>
                                    <p className="text-muted mb-1">Produits</p>
                                    <h2 className="fw-bold">{totalProducts}</h2>
                                </div>

                                <div className="icon-box bg-success text-white">
                                    📦
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Stock */}
                    <div className="col-12 col-md-4">
                        <div className="card border-0 shadow-sm dashboard-card">
                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>
                                    <p className="text-muted mb-1">Stock total</p>
                                    <h2 className="fw-bold">{totalStock}</h2>
                                </div>

                                <div className="icon-box bg-warning text-dark">
                                    📊
                                </div>

                            </div>
                        </div>
                    </div>

                </div>

                {/* STYLE */}
                <style>{`
                    .dashboard-card {
                        transition: 0.2s ease-in-out;
                        border-radius: 12px;
                    }

                    .dashboard-card:hover {
                        transform: translateY(-4px);
                        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                    }

                    .icon-box {
                        width: 52px;
                        height: 52px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 12px;
                        font-size: 22px;
                    }
                `}</style>

            </div>
        </AuthenticatedLayout>
    );
}