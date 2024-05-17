import React from 'react';

const SignUp = () => {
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
        <div className="wrapper" style={{ backgroundImage: `url('https://media.istockphoto.com/id/1480113864/photo/young-female-athlete-training-in-a-gym-using-sport-equipment.webp?b=1&s=170667a&w=0&k=20&c=kqCkN_5dOEuCoFBhhd9k2TJ-fgQveg96WLYwTZSGMgY=')` }}>
            <div className="inner">
                <div className="image-holder">
                    <img src="https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGd5bXxlbnwwfHwwfHx8MA%3D%3D" alt="" className='loginImg' />
                </div>
                <form action="">
                    <h3>Registration Form</h3>
                    <div className="form-group">
                        <input type="text" placeholder="First Name" className="input form-control" />
                        <input type="text" placeholder="Last Name" className="input form-control" />
                    </div>
                    <div className="form-wrapper">
                        <input type="text" placeholder="Username" className="input form-control" />
                        <i className="i zmdi zmdi-account"></i>
                    </div>
                    <div className="form-wrapper">
                        <input type="text" placeholder="Email Address" className="form-control" />
                        <i className="i zmdi zmdi-email"></i>
                    </div>
                    <div className="form-wrapper">
                        <select name="" id="" className="select form-control">
                            <option value="" disabled selected>Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                        <i className="i zmdi zmdi-caret-down" style={{ fontSize: '17px' }}></i>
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

export default SignUp;
