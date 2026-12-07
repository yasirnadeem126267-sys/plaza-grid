
import styles from './AdminProfile.module.css';

function AdminProfile() {
  const adminData= {
    fullName: 'Yasir Nadeem',
    email: 'yasir@gmail.com',
    phone: '+92 300 1234567',
    role: 'Super Admin',
    city: 'Lahore',
    bio: 'Managing daily orders, inventory, and store settings.'
  };
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Admin Profile</h3>
        <button
          type="button"
          >
          Edit Profile
        </button>
      </div>

      <div className="row g-4">
        {/* Left Side */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div className="mb-3">
              <img
                src="Yasir.jpeg"
                alt="Admin Image"
                className={`rounded-circle img-thumbnail ${styles.adminImg}`}
              />
            </div>
            <h5 className="mb-1">{adminData.fullName}</h5>
            <p className="text-muted small mb-2">{adminData.email}</p>
            <span className="badge bg-dark px-3 py-2 mb-3">{adminData.role}</span>

            
              <div className="mt-2">
                <label className="btn btn-sm btn-outline-primary">
                  Change Photo
                  <input type="file" />
                </label>
              </div>
            
          </div>
        </div>

        {/* Right Side*/}
        <div className="col-md-8">
          {/* Information Card */}
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-white py-3">
              <h6 className="mb-0 fw-bold">Personal Information</h6>
            </div>
            <div className="card-body">
              <form >
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>                    <input
                  type="text"
              name="fullName"
              className="form-control"
                    
                      
                      required
                    />
                  </div>

                  <div className="col-md-6">                    <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                
                    
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      className="form-control"
                     
                      
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control"
                                           
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">Bio / Note</label>
                    <textarea
                      name="bio"
                      rows="3"
                      className="form-control"
                     
                     
                    ></textarea>
                  </div>
                </div>

                
                  <div className="mt-4 text-end">
                    <button type="submit" className="btn btn-success px-4">
                      Save Changes
                    </button>
                  </div>
              </form>
            </div>
          </div>

          {/* Change password*/}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3">
              <h6 className="mb-0 fw-bold">Change Password</h6>
            </div>
            <div className="card-body">
              <form >
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label">Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      className="form-control"
                     
                      required
                    />
                 </div>

                <div className="col-md-4">
                    <label className="form-label">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      className="form-control"
                     
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                     
                      required
                    />
                  </div>
                </div>

                <div className="mt-4 text-end">
                  <button type="submit" className="btn btn-dark px-4">
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
