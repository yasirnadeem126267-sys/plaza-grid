
import styles from './Messages.module.css';
function Messages(){
const initialMessages = [
  {
    id: 1,
    name: 'Ali Raza',
    email: 'ali.raza@example.com',
    subject: 'Order Delivery Late',
    date: '08 Dec 2026',
    status: 'Unread',
    message: 'My order is late, please help me.'
  },
  {
    id: 2,
    name: 'Haris Nadeem',
    email: 'haris99@example.com',
    subject: 'lorem this is not enoughf',
    date: '07 Dec 2026',
    status: 'Read',
    message: 'I ordered to a samsung mobile but it seems like you are not serious'
  },
  {
    id: 3,
    name: 'Yasir Nadeem',
    email: 'yasir.t@example.com',
    subject: 'Payment Deducted Twice',
    date: '06 Dec 2026',
    status: 'Unread',
    message: 'My payment is cut two times, please hepl me'
  },
  {
    id: 4,
    name: 'Fahad Ali',
    email: 'fahad.m@example.com',
    subject: 'Bulk issue',
    date: '05 Dec 2026',
    status: 'Read',
    message: 'I want to purchase on hole sale rate 80 watches'
  }
];

return (
    <div className="container-fluid p-4 bg-white">
      {/* Top Header */}
      <div className={`d-flex justify-content-between align-items-center pb-2 mb-4 ${styles.headerBorder}`}>
        <h3 className={`m-0 fw-bold ${styles.orangeText}`}>plazaGrid - Customer Messages</h3>
        <span className="fw-bold text-secondary">Total Messages</span>
      </div>

      {/* Main Box */}
      <div className="row border rounded mx-0 bg-white">
        
        {/* Left Side box*/}
        <div className={`col-md-4 p-3 border-end ${styles.sidebarBg}`}>
          <h5 className={`pb-2 mb-3 border-bottom ${styles.orangeText}`}>Inbox</h5>

          
            <p className="text-muted text-center my-5">No messages found.</p>
           {
            initialMessages.map((msg, value)=>(
              <div
                key={value}
               
                className={`p-3 mb-2 border rounded bg-white ${styles.msgCard} `}
              >
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <strong>{msg.name}</strong>
                 
                </div>
                <p className="mb-1 small text-dark">{msg.subject}</p>
                <small className="text-muted">{msg.date}</small>
              </div>
            ))}
        
        </div>

        {/* Right Side Box */}
        <div className="col-md-8 p-4">
         
            <div>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h4 className="mb-1">Select Messsage</h4>
                  <p className="mb-1 small">
                     <strong>{initialMessages.name}</strong> ({initialMessages.email})
                  </p>
                  <small className="text-muted"></small>
                </div>
                <button
                  className="btn btn-outline-danger btn-sm"
                  
                >
                  Delete
                </button>
              </div>

              <hr />

              <div className="p-3 bg-light border rounded mb-4">
                <p className="m-0">selectedMsg message</p>
              </div>

              {/* Reply Form */}
              <form >
                <div className="mb-3">
                  <label className="form-label fw-bold">Write a Reply:</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Type your reply here..."
                
                    
                  ></textarea>
                </div>
                <button type="submit" className={`btn text-white fw-bold px-4 ${styles.orangeBtn}`}>
                  Send Reply
                </button>
              </form>
            </div>
          
            <div className="text-center text-muted my-5 py-5">
              <p>Select a message from the left to read.</p>
            </div>
          
        </div>

      </div>
    </div>
  );




}
  export default Messages;
