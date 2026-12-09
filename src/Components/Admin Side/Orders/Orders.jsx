import React from 'react'

function Orders() {
  return (
   <>

   <div className="admin-layout">


    
        <div className="brand">
            <h3>plaza<span>Grid</span></h3>
            <small>Admin Panel</small>
        </div>

        <nav className="sidebar-nav">
            <a href="admin-dashboard.html"></a>
            <a href="admin-products.html"> Products</a>
            <a href="admin-categories.html"> Categories</a>
            <a href="admin-orders.html" className="active">Orders</a>
            <a href="admin-customers.html"> Customers</a>
            <a href="admin-inventory.html"> Inventory</a>
            <a href="admin-messages.html"> Messages</a>
            <a href="admin-profile.html"> Admin Profile</a>
            <a href="admin-settings.html"><i className="bi bi-gear"></i> Settings</a>
        </nav>

        <a href="admin-login.html" className="logout-link">
            <i className="bi bi-box-arrow-right"></i> Logout
        </a>
    


    <main className="main-content">

        <header className="topbar">
            <button className="menu-btn" id="menuBtn">
                <i className="bi bi-list"></i>
            </button>

            <div>
                <h5>Manage Orders</h5>
                <small>View and manage customer orders</small>
            </div>

            <div className="admin-info">
                <div className="admin-avatar">A</div>
                <span>Admin</span>
            </div>
        </header>

        <section className="page-content">

            <div className="page-heading">
                <div>
                    <h2>Orders</h2>
                    <p>Manage all customer orders from one place.</p>
                </div>

                <button className="btn refresh-btn" id="refreshBtn">
                    <i className="bi bi-arrow-clockwise"></i> Refresh
                </button>
            </div>

        
            <div className="row g-3 mb-4">

                <div className="col-sm-6 col-xl-3">
                    <div className="summary-card">
                        <div className="summary-icon orange"><i className="bi bi-cart3"></i></div>
                        <div>
                            <p>Total Orders</p>
                            <h3 id="totalOrders">0</h3>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-xl-3">
                    <div className="summary-card">
                        <div className="summary-icon yellow"><i className="bi bi-hourglass-split"></i></div>
                        <div>
                            <p>Pending Orders</p>
                            <h3 id="pendingOrders">0</h3>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-xl-3">
                    <div className="summary-card">
                        <div className="summary-icon green"><i className="bi bi-check-circle"></i></div>
                        <div>
                            <p>Confirmed Orders</p>
                            <h3 id="confirmedOrders">0</h3>
                        </div>
                    </div>
                </div>

                <div className="col-sm-6 col-xl-3">
                    <div className="summary-card">
                        <div className="summary-icon blue"><i className="bi bi-truck"></i></div>
                        <div>
                            <p>Delivered Orders</p>
                            <h3 id="deliveredOrders">0</h3>
                        </div>
                    </div>
                </div>

            </div>

            
            <div className="content-card">

                <div className="table-heading">
                    <div>
                        <h5>All Orders</h5>
                        <p>Search, filter and update customer orders.</p>
                    </div>

                    <div className="filters">
                        <div className="search-box">
                            <i className="bi bi-search"></i>
                            <input type="text" id="searchOrder"
                                   placeholder="Search order or customer..."/>
                        </div>

                        <select id="statusFilter" className="form-select">
                            <option value="All">All Statuses</option>
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Date</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody id="ordersTableBody"></tbody>
                    </table>
                </div>

                <div id="emptyMessage" className="empty-message d-none">
                    <i className="bi bi-cart-x"></i>
                    <h5>No Orders Found</h5>
                    <p>Customer orders will appear here after checkout.</p>
                </div>

            </div>
        </section>
    </main>
</div>


<div className="modal fade" id="orderDetailsModal" tabindex="-1">
    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">

            <div className="modal-header">
                <h5 className="modal-title">Order Details</h5>
                <button type="button" className="btn-close"
                        data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body" id="orderDetailsContent">
            </div>

            <div className="modal-footer">
                <button type="button" className="btn cancel-btn"
                        data-bs-dismiss="modal">Close</button>
            </div>

        </div>
    </div>
</div>

   </>



  )
}

export default Orders