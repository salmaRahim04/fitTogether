import React from 'react';

const Login = () => {
    return (
        <div>
        <div className='Navbar'>
      <h1>FitTogether</h1>
      <div className='items'>
          <p>Home</p>
          <p>Products</p>
          <p>MemberShip</p>
          <p>Guide</p>
          <p>GymCommunity</p>
      </div>

     <div>
       <button>Get Started</button>
     </div>
   </div>
      <div className="wrapper" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z3JlZW4lMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')` }}>
          <div className="inner">
              <div className="image-holder">
                  <img src="https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwbWFufGVufDB8fDB8fHww" alt="" className='loginImg' />
              </div>
              <form action="">
                  <h3>Login Form</h3>
                
                  <div className="form-wrapper">
                      <input type="text" placeholder="Email Address" className="form-control" />
                      <i className="i zmdi zmdi-email"></i>
                  </div>
                  <div className="form-wrapper">
                      <input type="password" placeholder="Password" className="form-control" />
                      <i className="zmdi zmdi-lock"></i>
                  </div>
                  <div className="form-wrapper">
                      <input type="password" placeholder="Confirm Password" className="form-control input" />
                      <i className="i zmdi zmdi-lock"></i>
                  </div>
                  <button className='button'>Register <i className="zmdi zmdi-arrow-right"></i></button>
              </form>
          </div>
      </div>
    </div>
    );
}

export default Login;
