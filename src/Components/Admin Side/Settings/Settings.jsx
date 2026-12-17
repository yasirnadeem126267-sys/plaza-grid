import styles from "./Settings.module.css";

function Settings() {
  return (
    <div className={`container py-4 ${styles.settingsBox}`}>
      <h3 className="mb-4">Settings</h3>

      <form>
        {/* General */}
        <div className="card mb-3">
          <div className="card-header">General</div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Store Name</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Support Email</label>
                <input type="email" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Logo</label>
                <input type="file" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Favicon</label>
                <input type="file" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone / WhatsApp</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-3">
                <label className="form-label">Currency</label>
                <select className="form-select">
                  <option>PKR</option>
                  <option>USD</option>
                </select>
              </div>

              <div className="col-md-3">
                <label className="form-label">Timezone</label>
                <select className="form-select">
                  <option>Asia/Karachi</option>
                  <option>UTC</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">Business Address</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">Facebook URL</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">Instagram URL</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">TikTok URL</label>
                <input type="text" className="form-control" />
              </div>
            </div>
          </div>
        </div>

        {/* Shipping */}
        <div className="card mb-3">
          <div className="card-header">Shipping</div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Default Shipping Rate</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Free Shipping Minimum</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Local City Rate</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Out-of-City Rate</label>
                <input type="number" className="form-control" />
              </div>
            </div>
          </div>
        </div>

        {/* Payments */}
        <div className="card mb-3">
          <div className="card-header">Payments</div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="cod" />
                  <label className="form-check-label" htmlFor="cod">
                    Enable Cash on Delivery (COD)
                  </label>
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label">COD Order Limit</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-12">
                <label className="form-label">Bank Account Details</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">JazzCash Number</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Easypaisa Number</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">Gateway Mode</label>
                <select className="form-select">
                  <option>Test</option>
                  <option>Live</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Gateway Public Key</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-4">
                <label className="form-label">Gateway Secret Key</label>
                <input type="password" className="form-control" />
              </div>
            </div>
          </div>
        </div>

        {/* Orders & Tax */}
        <div className="card mb-3">
          <div className="card-header">Orders & Tax</div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Order Prefix</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Low Stock Threshold</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-md-6">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="tax" />
                  <label className="form-check-label" htmlFor="tax">
                    Enable Tax
                  </label>
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label">Tax Rate (%)</label>
                <input type="number" className="form-control" />
              </div>

              <div className="col-12">
                <label className="form-label">Invoice Footer</label>
                <input type="text" className="form-control" />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card mb-3">
          <div className="card-header">Notifications</div>
          <div className="card-body">
            <div className="mb-3">
              <label className="form-label">Order Alert Email</label>
              <input type="email" className="form-control" />
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="placed" />
              <label className="form-check-label" htmlFor="placed">
                Order Placed Email
              </label>
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="shipped" />
              <label className="form-check-label" htmlFor="shipped">
                Order Shipped Email
              </label>
            </div>

            <div className="form-check">
              <input type="checkbox" className="form-check-input" id="cancelled" />
              <label className="form-check-label" htmlFor="cancelled">
                Order Cancelled Email
              </label>
            </div>
          </div>
        </div>

        {/* SEO & System */}
        <div className="card mb-3">
          <div className="card-header">SEO & System</div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Default Meta Title</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Default Meta Description</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Google Analytics ID</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-md-6">
                <label className="form-label">Meta Pixel ID</label>
                <input type="text" className="form-control" />
              </div>

              <div className="col-12">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="maintenance" />
                  <label className="form-check-label" htmlFor="maintenance">
                    Maintenance Mode
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-warning">
          Save Settings
        </button>
      </form>
    </div>
  );
}

export default Settings;
