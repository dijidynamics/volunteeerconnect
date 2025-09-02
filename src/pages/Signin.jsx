import React from 'react'

const Signin = () => {
  return (
   <div className="container mt-5">
      <h2 className="text-warning fw-bold mb-4">Signinp</h2>
        <form className="w-50 mx-auto">
              <div className="mb-3">
          <label className="form-label">Name / Organizaion Name</label>
          <input type="text" className="form-control" placeholder="Name or Organization Name" />
        </div>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" placeholder="Enter email" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" placeholder="Password" />
        </div>
        <button type="submit" className="btn btn-warning w-100">Submit</button>
      </form>
    </div>
  )
}

export default Signin
