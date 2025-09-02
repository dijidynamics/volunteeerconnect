import React from 'react'

const Signup = () => {
  return (
     <div className="container mt-5">
      <h2 className="text-warning fw-bold mb-4">Signup</h2>
        <form className="w-50 mx-auto">
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" placeholder="Enter email" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" placeholder="Password" />
        </div>
        <button type="submit" className="btn btn-warning w-100">Signup</button>
      </form>
    </div>
  )
}

export default Signup
